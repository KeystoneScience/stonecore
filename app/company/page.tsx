import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Layers, ExternalLink } from 'lucide-react';

const pillars = [
  {
    label: 'Incubation',
    href: 'https://stonecore.io/#contact',
    description: 'We co-build new SaaS products with domain experts and design partners.',
  },
  {
    label: 'Partnerships',
    href: 'https://stonecore.io/#contact',
    description: 'We partner with founders and teams to scale durable SaaS products.',
  },
  {
    label: 'Shared Platform',
    href: 'https://stonecore.io/company',
    description: 'We are building shared data infrastructure, AI evaluation, and security tooling.',
  },
  {
    label: 'Governance',
    href: 'https://stonecore.io/company',
    description: 'Long-term ownership with product-led, operator-first decision making.',
  },
];

export const metadata: Metadata = {
  metadataBase: new URL('https://stonecore.io'),
  title: 'Company',
  description:
    'StoneCore is an AI lab and holding company building a portfolio of SaaS products.',
  alternates: {
    canonical: 'https://stonecore.io/company',
  },
  openGraph: {
    title: 'Company | StoneCore',
    description:
      'Learn about StoneCore’s operating model and portfolio approach.',
    type: 'article',
    url: 'https://stonecore.io/company',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@stonecore',
    creator: '@stonecore',
    title: 'Company | StoneCore',
    description:
      'Learn about StoneCore’s operating model and portfolio approach.',
  },
};

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E5E5E5]" style={{ height: '72px' }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-base font-medium text-[#404040] hover:text-green-500 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            Back
          </Link>
          <div className="inline-flex items-center gap-2 text-[#171717] font-semibold">
            <Layers size={18} className="text-green-500" />
            <span>Company</span>
          </div>
          <div className="w-16" />
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">Company</h1>
          <p className="text-lg md:text-xl text-[#404040] leading-relaxed">
            StoneCore is a holding company and AI lab. We originate products, partner with operators, and scale
            them with shared platform, talent, and operational support.
          </p>

          <div className="space-y-4">
            {pillars.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl bg-white p-6 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[#171717]">{item.label}</p>
                    <p className="text-sm text-[#404040] mt-1">{item.description}</p>
                  </div>
                  <ExternalLink size={18} className="text-green-500 flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>

          <div className="pt-6">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 text-green-500 font-semibold hover:gap-3 transition-all duration-200 hover:text-green-600"
            >
              Reach out via the contact form
              <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
