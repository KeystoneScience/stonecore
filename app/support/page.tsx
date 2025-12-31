import type { Metadata } from 'next';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  metadataBase: new URL('https://stonecore.io'),
  title: 'Support & Business Info',
  description:
    'StoneCore customer support information, business details, and product overview.',
  alternates: {
    canonical: 'https://stonecore.io/support',
  },
  openGraph: {
    title: 'Support & Business Info | StoneCore',
    description:
      'Customer support information, business details, and product overview for StoneCore.',
    type: 'website',
    url: 'https://stonecore.io/support',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@stonecore',
    creator: '@stonecore',
    title: 'Support & Business Info | StoneCore',
    description:
      'Customer support information, business details, and product overview for StoneCore.',
  },
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#171717]">
      <SiteHeader />

      <main className="px-6 pb-24 pt-32 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1000px] space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">Support & Business Info</h1>
            <p className="text-lg md:text-xl text-[#404040]">
              StoneCore is an AI lab and holding company building a portfolio of AI-native SaaS products. This page
              provides support details and public business information.
            </p>
          </header>

          <section className="rounded-2xl bg-white p-8 md:p-10 shadow-none space-y-6">
            <h2 className="text-2xl font-semibold">Business Details</h2>
            <dl className="grid gap-4 sm:grid-cols-2 text-[#404040]">
              <div>
                <dt className="font-semibold text-[#171717]">Business name</dt>
                <dd>StoneCore</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171717]">DBA</dt>
                <dd>StoneCore</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171717]">Industry</dt>
                <dd>AI software / SaaS</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171717]">Statement descriptor</dt>
                <dd>STONECORE.IO</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171717]">Support address</dt>
                <dd>28 Geary Street, San Francisco, CA US</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#171717]">Website</dt>
                <dd>https://stonecore.io</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl bg-white p-8 md:p-10 shadow-none space-y-6">
            <h2 className="text-2xl font-semibold">Products & Services</h2>
            <div className="space-y-4 text-[#404040]">
              <p>
                StoneCore builds AI-native SaaS products designed to improve core business workflows. Our products are
                created through applied research, design partnerships, and long-term ownership.
              </p>
              <p>
                The portfolio is designed to include internal tools and independently operated SaaS offerings. Typical
                product categories include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Workflow automation and decision support for operations teams</li>
                <li>AI-assisted reporting, forecasting, and finance workflow tooling</li>
                <li>Customer intelligence systems for support, success, and revenue teams</li>
                <li>Internal AI tooling for data processing, evaluation, and compliance</li>
              </ul>
              <p>
                For the latest product availability or access, contact our support team.
              </p>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-8 md:p-10 shadow-none space-y-6">
            <h2 className="text-2xl font-semibold">Customer Support</h2>
            <div className="space-y-4 text-[#404040]">
              <p>
                Email <a className="underline text-green-500 hover:text-green-600" href="mailto:hello@stonecore.io">hello@stonecore.io</a>
                {' '}for product questions, account help, or partnership inquiries.
              </p>
              <p>
                For press requests, email <a className="underline text-green-500 hover:text-green-600" href="mailto:press@stonecore.io">press@stonecore.io</a>.
              </p>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
