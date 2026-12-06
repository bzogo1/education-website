import Link from "next/link";

export const SiteFooter = () => (
  <footer className="pt-10 lg:pt-20 border-t border-white/20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 pb-12 lg:pb-24 gap-8 lg:gap-4">
        <article>
          <h3 className="mb-4 font-semibold text-white text-sm">Product</h3>
          <nav className="space-y-4">
            <Link href="/pricing" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Pricing</Link>
            <Link href="/docs" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Documentation</Link>
          </nav>
        </article>
        <article>
          <h3 className="mb-4 font-semibold text-white text-sm">Resources</h3>
          <nav className="space-y-4">
            <Link href="/docs" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Getting Started</Link>
            <Link href="/docs" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">API Reference</Link>
            <Link href="/support" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Help Center</Link>
          </nav>
        </article>
        <article>
          <h3 className="mb-4 font-semibold text-white text-sm">Company</h3>
          <nav className="space-y-4">
            <Link href="/" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">About Us</Link>
            <Link href="/signup" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Careers</Link>
            <Link href="/support" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Contact</Link>
          </nav>
        </article>
        <article>
          <h3 className="mb-4 font-semibold text-white text-sm">Legal</h3>
          <nav className="space-y-4">
            <Link href="/privacy" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-zinc-400 block text-sm leading-5 hover:text-white transition">Terms of Service</Link>
          </nav>
        </article>
      </div>
      <div className="pt-4 pb-8 border-t flex flex-col sm:flex-row gap-5 justify-between border-white/20">
        <div>
          <p className="text-zinc-400 text-sm leading-5  transition">
            © {new Date().getFullYear()} Writemate AI. All rights reserved.
          </p>
        </div>
        <div>
          <nav className="flex gap-4 items-center">
            <Link href="/privacy" className="text-zinc-400 text-sm leading-5 hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-zinc-400 text-sm leading-5 hover:text-white transition">Terms of Service</Link>
          </nav>
        </div>
      </div>
    </div>
  </footer>
);
