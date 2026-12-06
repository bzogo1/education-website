import Link from "next/link";
import { SiteHeader } from "@/components/writemate/site-header";
import { SiteFooter } from "@/components/writemate/site-footer";

export default function NotFound() {
  return (
    <div className="antialiased bg-theme-dark min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-y border-white/20 relative mb-20">
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="border-x border-white/20">
              <div className="max-w-xl mx-auto pt-20 lg:pt-30 pb-15 text-center relative z-20">
                <h2 className="text-white font-medium text-3xl lg:text-4xl mb-3">Page Not Found!</h2>
                <p className="text-base text-white/80 mb-5 lg:mb-10">
                  It seems the page you were looking for could not be found.
                </p>
                <Link
                  href="/"
                  className="text-white shrink-0 font-normal bg-white/5 border py-3 border-white/40 transition-all hover:bg-white/10 px-6 inline-flex font-mono items-center justify-center text-base"
                >
                  Back to Homepage
                </Link>
              </div>
              <div className="-mt-30 lg:-mt-60 relative z-10">
                <img src="/images/404.png" alt="404 illustration" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
