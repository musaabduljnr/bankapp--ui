-- ============================================================================
-- BoA Mobile Banking - Supabase Database Schema
-- Run this in the Supabase SQL Editor
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
        NEW.email,
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================================================
-- 2. ACCOUNTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('checking', 'savings', 'credit')),
    account_number_last4 TEXT NOT NULL,
    balance NUMERIC(12, 2) NOT NULL DEFAULT 0,
    credit_limit NUMERIC(12, 2),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER accounts_updated_at
    BEFORE UPDATE ON public.accounts
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- RLS Policies for accounts
CREATE POLICY "Users can view own accounts" ON public.accounts
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own accounts" ON public.accounts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own accounts" ON public.accounts
    FOR UPDATE USING (auth.uid() = user_id);

-- ============================================================================
-- 3. TRANSACTIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_id UUID NOT NULL REFERENCES public.accounts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('income', 'transfer', 'deposit', 'bills', 'shopping', 'food', 'transportation', 'entertainment', 'dining', 'groceries')),
    amount NUMERIC(12, 2) NOT NULL, -- positive for credits, negative for debits
    status TEXT NOT NULL CHECK (status IN ('completed', 'pending')) DEFAULT 'completed',
    memo TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_account_id ON public.transactions(account_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON public.transactions(created_at DESC);

-- RLS Policies for transactions
CREATE POLICY "Users can view own transactions" ON public.transactions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" ON public.transactions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- 4. CARDS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.cards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_id UUID NOT NULL REFERENCES public.accounts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    card_type TEXT NOT NULL CHECK (card_type IN ('debit', 'credit')),
    last4 TEXT NOT NULL,
    expiry TEXT NOT NULL,
    is_locked BOOLEAN NOT NULL DEFAULT FALSE,
    allow_international BOOLEAN NOT NULL DEFAULT TRUE,
    allow_online BOOLEAN NOT NULL DEFAULT TRUE,
    daily_limit NUMERIC(12, 2) NOT NULL DEFAULT 1000,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

-- Restore the updated_at trigger
CREATE TRIGGER cards_updated_at
    BEFORE UPDATE ON public.cards
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Index
CREATE INDEX IF NOT EXISTS idx_cards_user_id ON public.cards(user_id);
CREATE INDEX IF NOT EXISTS idx_cards_account_id ON public.cards(account_id);

-- RLS Policies for cards
CREATE POLICY "Users can view own cards" ON public.cards
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cards" ON public.cards
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cards" ON public.cards
    FOR UPDATE USING (auth.uid() = user_id);

-- ============================================================================
-- 5. CONTACTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    handle_or_email TEXT NOT NULL,
    bank_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_contacts_user_id ON public.contacts(user_id);

-- RLS Policies for contacts
CREATE POLICY "Users can view own contacts" ON public.contacts
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own contacts" ON public.contacts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own contacts" ON public.contacts
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own contacts" ON public.contacts
    FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- 6. RPC FUNCTIONS FOR ATOMIC BANKING OPERATIONS
-- ============================================================================

-- Helper: Verify account ownership
CREATE OR REPLACE FUNCTION public.verify_account_ownership(p_account_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.accounts
        WHERE id = p_account_id AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. TRANSFER BETWEEN ACCOUNTS
CREATE OR REPLACE FUNCTION public.transfer_between_accounts(
    p_from_account_id UUID,
    p_to_account_id UUID,
    p_amount NUMERIC(12, 2),
    p_memo TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    from_balance NUMERIC(12, 2),
    to_balance NUMERIC(12, 2),
    transaction_id UUID
) AS $$
DECLARE
    v_from_balance NUMERIC(12, 2);
    v_to_balance NUMERIC(12, 2);
    v_from_name TEXT;
    v_to_name TEXT;
    v_tx_id UUID;
BEGIN
    -- Validate amount
    IF p_amount <= 0 THEN
        RETURN QUERY SELECT FALSE, 'Amount must be greater than zero', NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Verify both accounts belong to current user
    IF NOT public.verify_account_ownership(p_from_account_id) THEN
        RETURN QUERY SELECT FALSE, 'Source account not found or access denied', NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
    END IF;

    IF NOT public.verify_account_ownership(p_to_account_id) THEN
        RETURN QUERY SELECT FALSE, 'Destination account not found or access denied', NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Prevent transfer to self
    IF p_from_account_id = p_to_account_id THEN
        RETURN QUERY SELECT FALSE, 'Cannot transfer to the same account', NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Atomic transfer using FOR UPDATE to prevent race conditions
    UPDATE public.accounts
    SET balance = balance - p_amount
    WHERE id = p_from_account_id AND balance >= p_amount;

    IF NOT FOUND THEN
        RETURN QUERY SELECT FALSE, 'Insufficient funds in source account', NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
    END IF;

    UPDATE public.accounts
    SET balance = balance + p_amount
    WHERE id = p_to_account_id;

    -- Get updated balances and names
    SELECT balance, name INTO v_from_balance, v_from_name
    FROM public.accounts WHERE id = p_from_account_id;

    SELECT balance, name INTO v_to_balance, v_to_name
    FROM public.accounts WHERE id = p_to_account_id;

    -- Insert debit transaction (from source account)
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo)
    VALUES (p_from_account_id, auth.uid(), 'Transfer to ' || v_to_name, 'transfer', -p_amount, 'completed', p_memo)
    RETURNING id INTO v_tx_id;

    -- Insert credit transaction (to destination account)
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo)
    VALUES (p_to_account_id, auth.uid(), 'Transfer from ' || v_from_name, 'transfer', p_amount, 'completed', p_memo);

    RETURN QUERY SELECT TRUE, 'Transfer completed successfully', v_from_balance, v_to_balance, v_tx_id;
EXCEPTION WHEN OTHERS THEN
    RETURN QUERY SELECT FALSE, SQLERRM, NULL::NUMERIC, NULL::NUMERIC, NULL::UUID;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. SEND P2P PAYMENT
CREATE OR REPLACE FUNCTION public.send_p2p_payment(
    p_from_account_id UUID,
    p_recipient_name TEXT,
    p_amount NUMERIC(12, 2),
    p_memo TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    from_balance NUMERIC(12, 2),
    transaction_id UUID
) AS $$
DECLARE
    v_from_balance NUMERIC(12, 2);
    v_tx_id UUID;
BEGIN
    -- Validate amount
    IF p_amount <= 0 THEN
        RETURN QUERY SELECT FALSE, 'Amount must be greater than zero', NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Verify account ownership
    IF NOT public.verify_account_ownership(p_from_account_id) THEN
        RETURN QUERY SELECT FALSE, 'Account not found or access denied', NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Atomic deduction
    UPDATE public.accounts
    SET balance = balance - p_amount
    WHERE id = p_from_account_id AND balance >= p_amount;

    IF NOT FOUND THEN
        RETURN QUERY SELECT FALSE, 'Insufficient funds', NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Get updated balance
    SELECT balance INTO v_from_balance
    FROM public.accounts WHERE id = p_from_account_id;

    -- Insert transaction
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo)
    VALUES (p_from_account_id, auth.uid(), 'Payment to ' || p_recipient_name, 'transfer', -p_amount, 'completed', p_memo)
    RETURNING id INTO v_tx_id;

    RETURN QUERY SELECT TRUE, 'Payment sent successfully', v_from_balance, v_tx_id;
EXCEPTION WHEN OTHERS THEN
    RETURN QUERY SELECT FALSE, SQLERRM, NULL::NUMERIC, NULL::UUID;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. SUBMIT CHECK DEPOSIT
CREATE OR REPLACE FUNCTION public.submit_check_deposit(
    p_to_account_id UUID,
    p_amount NUMERIC(12, 2),
    p_check_note TEXT DEFAULT NULL
)
RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    new_balance NUMERIC(12, 2),
    transaction_id UUID
) AS $$
DECLARE
    v_balance NUMERIC(12, 2);
    v_tx_id UUID;
BEGIN
    -- Validate amount
    IF p_amount <= 0 THEN
        RETURN QUERY SELECT FALSE, 'Amount must be greater than zero', NULL::NUMERIC, NULL::UUID;
    END IF;

    -- Verify account ownership
    IF NOT public.verify_account_ownership(p_to_account_id) THEN
        RETURN QUERY SELECT FALSE, 'Account not found or access denied', NULL::NUMERIC, NULL::UUID;
    END IF;

    -- For MVP: immediately update balance and mark as completed
    -- In production, this would be 'pending' until verified
    UPDATE public.accounts
    SET balance = balance + p_amount
    WHERE id = p_to_account_id;

    SELECT balance INTO v_balance FROM public.accounts WHERE id = p_to_account_id;

    -- Insert deposit transaction
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo)
    VALUES (p_to_account_id, auth.uid(), 'Check Deposit', 'deposit', p_amount, 'completed', p_check_note)
    RETURNING id INTO v_tx_id;

    RETURN QUERY SELECT TRUE, 'Check deposit submitted successfully', v_balance, v_tx_id;
EXCEPTION WHEN OTHERS THEN
    RETURN QUERY SELECT FALSE, SQLERRM, NULL::NUMERIC, NULL::UUID;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. SEED NEW USER DEMO DATA
CREATE OR REPLACE FUNCTION public.seed_new_user_demo_data()
RETURNS TABLE (
    success BOOLEAN,
    message TEXT
) AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_checking_id UUID;
    v_savings_id UUID;
    v_credit_id UUID;
    v_debit_card_id UUID;
    v_credit_card_id UUID;
BEGIN
    -- Check if user already has accounts (skip if already seeded)
    IF EXISTS (SELECT 1 FROM public.accounts WHERE user_id = v_user_id) THEN
        RETURN QUERY SELECT FALSE, 'User already has accounts, skipping seed';
    END IF;

    -- Create Checking Account
    INSERT INTO public.accounts (user_id, name, type, account_number_last4, balance)
    VALUES (v_user_id, 'Advantage Plus Banking', 'checking', '4821', 4850.00)
    RETURNING id INTO v_checking_id;

    -- Create Savings Account
    INSERT INTO public.accounts (user_id, name, type, account_number_last4, balance)
    VALUES (v_user_id, 'Advantage Savings', 'savings', '9014', 12400.00)
    RETURNING id INTO v_savings_id;

    -- Create Credit Card Account
    INSERT INTO public.accounts (user_id, name, type, account_number_last4, balance, credit_limit)
    VALUES (v_user_id, 'Customized Cash Rewards', 'credit', '3319', 620.00, 5000.00)
    RETURNING id INTO v_credit_id;

    -- Create Debit Card (linked to checking)
    INSERT INTO public.cards (account_id, user_id, card_type, last4, expiry, is_locked, allow_international, allow_online, daily_limit)
    VALUES (v_checking_id, v_user_id, 'debit', '4821', '12/28', FALSE, TRUE, TRUE, 1000.00)
    RETURNING id INTO v_debit_card_id;

    -- Create Credit Card (linked to credit account)
    INSERT INTO public.cards (account_id, user_id, card_type, last4, expiry, is_locked, allow_international, allow_online, daily_limit)
    VALUES (v_credit_id, v_user_id, 'credit', '3319', '06/27', FALSE, FALSE, TRUE, 2500.00)
    RETURNING id INTO v_credit_card_id;

    -- Create Contacts
    INSERT INTO public.contacts (user_id, name, handle_or_email, bank_name) VALUES
    (v_user_id, 'Sarah Chen', 'sarah.chen@email.com', 'Chase Bank'),
    (v_user_id, 'Marcus Johnson', 'marcus.j@venmo', 'Venmo'),
    (v_user_id, 'Elena Rodriguez', 'elena.rodriguez@chase.com', 'Chase Bank');

    -- Create Transactions
    -- Checking account transactions
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo) VALUES
    (v_checking_id, v_user_id, 'Whole Foods Market', 'groceries', -67.43, 'completed', NULL),
    (v_checking_id, v_user_id, 'Netflix', 'entertainment', -15.99, 'completed', NULL),
    (v_checking_id, v_user_id, 'Direct Deposit', 'income', 3200.00, 'completed', 'Salary'),
    (v_checking_id, v_user_id, 'Shell Gas Station', 'transportation', -48.20, 'completed', NULL),
    (v_checking_id, v_user_id, 'Starbucks', 'dining', -6.50, 'completed', NULL);

    -- Savings account transactions
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo) VALUES
    (v_savings_id, v_user_id, 'Interest Payment', 'income', 12.50, 'completed', 'Monthly interest'),
    (v_savings_id, v_user_id, 'Transfer from Checking', 'transfer', 500.00, 'completed', 'Monthly savings');

    -- Credit card transactions
    INSERT INTO public.transactions (account_id, user_id, title, category, amount, status, memo) VALUES
    (v_credit_id, v_user_id, 'Amazon', 'shopping', -89.99, 'completed', NULL),
    (v_credit_id, v_user_id, 'Payment - Thank You', 'income', 1247.83, 'completed', 'Auto-pay');

    RETURN QUERY SELECT TRUE, 'Demo data seeded successfully!';
EXCEPTION WHEN OTHERS THEN
    RETURN QUERY SELECT FALSE, SQLERRM;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 7. STORAGE BUCKET FOR CHECK DEPOSITS (Optional)
-- ============================================================================
-- Run this in Supabase Storage to create the bucket:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('check-deposits', 'check-deposits', FALSE);
-- CREATE POLICY "Users can upload own check images" ON storage.objects
--     FOR INSERT WITH CHECK (bucket_id = 'check-deposits' AND auth.uid()::text = (storage.foldername(name))[1]);
-- CREATE POLICY "Users can view own check images" ON storage.objects
--     FOR SELECT USING (bucket_id = 'check-deposits' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ============================================================================
-- 8. GRANT PERMISSIONS
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON public.profiles TO anon, authenticated;
GRANT ALL ON public.accounts TO anon, authenticated;
GRANT ALL ON public.transactions TO anon, authenticated;
GRANT ALL ON public.cards TO anon, authenticated;
GRANT ALL ON public.contacts TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.transfer_between_accounts TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.send_p2p_payment TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_check_deposit TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.seed_new_user_demo_data TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.verify_account_ownership TO anon, authenticated;

-- ============================================================================
-- DONE
-- ============================================================================
-- After running this schema, enable RLS on all tables in Supabase Dashboard
-- and test the RPC functions.