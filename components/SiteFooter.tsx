import Link from 'next/link';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 md:px-12 bg-[#F5F5F5] border-t border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between text-sm text-[#525252]">
        <p className="text-[#737373]">Copyright {currentYear} StoneCore.</p>
        <div className="flex flex-wrap items-center gap-4 text-green-500 font-semibold">
          <Link href="/company" className="transition-colors duration-200 text-green-500 hover:text-green-600">
            Company
          </Link>
          <Link href="/insights" className="transition-colors duration-200 text-green-500 hover:text-green-600">
            Insights
          </Link>
          <Link href="/support" className="transition-colors duration-200 text-green-500 hover:text-green-600">
            Support
          </Link>
          <Link href="/#contact" className="transition-colors duration-200 text-green-500 hover:text-green-600">
            Contact
          </Link>
          <Link href="/press-kit" className="transition-colors duration-200 text-green-500 hover:text-green-600">
            Media Kit
          </Link>
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-[#737373]">
          <a href="mailto:hello@stonecore.io" className="hover:text-green-600 transition-colors duration-200">
            hello@stonecore.io
          </a>
          <span>28 Geary Street, San Francisco, CA US</span>
        </div>
      </div>
    </footer>
  );
}
