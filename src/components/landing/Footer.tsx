import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-bank-border bg-white px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div><Link href="/landing" className="flex items-center gap-2.5 font-bold"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bank-navy text-sm text-white">B</span>BoA</Link><p className="mt-4 max-w-xs text-sm leading-6 text-bank-slate">Modern banking for the speed of now.</p></div>
        <div><h3 className="font-bold">Product</h3><div className="mt-4 space-y-3 text-sm text-bank-slate"><a href="#features">Features</a><br/><a href="#cards">Cards</a><br/><a href="#security">Security</a></div></div>
        <div><h3 className="font-bold">Account</h3><div className="mt-4 space-y-3 text-sm text-bank-slate"><Link href="/login">Sign In</Link><br/><Link href="/login">Open Account</Link></div></div>
        <div><h3 className="font-bold">Support</h3><div className="mt-4 space-y-3 text-sm text-bank-slate"><a href="#faq">FAQ</a><br/><a href="mailto:support@example.com">Contact</a></div></div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-bank-border pt-6 text-xs text-bank-slate">© {new Date().getFullYear()} BoA. All rights reserved.</div>
    </footer>
  )
}
