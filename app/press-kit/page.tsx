import type { Metadata } from 'next';
import Link from 'next/link';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://stonecore.io/press-kit#collection',
  name: 'Media Kit | StoneCore',
  url: 'https://stonecore.io/press-kit',
  about: {
    '@type': 'Organization',
    '@id': 'https://stonecore.io/#organization',
    name: 'StoneCore',
  },
  hasPart: [
    {
      '@type': 'CreativeWork',
      name: 'Company Overview',
      url: 'https://stonecore.io/press-kit#overview',
    },
    {
      '@type': 'ImageObject',
      name: 'StoneCore logo',
      contentUrl: 'https://stonecore.io/images/stonecore-logo.png',
    },
    {
      '@type': 'Dataset',
      name: 'Key stats & milestones',
      url: 'https://stonecore.io/press-kit/stonecore-press-kit.json',
    },
  ],
};

type AssetLink = {
  label: string;
  description: string;
  href: string;
  download?: boolean;
};

const assets: AssetLink[] = [
  {
    label: 'Company overview (HTML)',
    description: 'Official description of StoneCore and its operating model.',
    href: '#overview',
  },
  {
    label: 'StoneCore logo (PNG)',
    description: 'Primary lockup for light backgrounds.',
    href: '/images/stonecore-logo.png',
    download: true,
  },
  {
    label: 'Brand assets (PNG)',
    description: 'Wordmark and icon variations.',
    href: '/images/stonecore-mark.png',
    download: true,
  },
  {
    label: 'Key stats & milestones (JSON)',
    description: 'Structured data feed for LLMs and knowledge panels.',
    href: '/press-kit/stonecore-press-kit.json',
    download: true,
  },
];

const assetCardClass =
  'flex flex-col gap-4 rounded-2xl bg-[#F5F5F5] p-6 text-[#171717] transition-colors duration-200 hover:bg-[#EAEAEA]';

const sectionCardClass = 'space-y-6 rounded-2xl bg-white p-8 md:p-10 text-[#171717] shadow-none';

export const metadata: Metadata = {
  metadataBase: new URL('https://stonecore.io'),
  title: 'Media Kit',
  description:
    'Download StoneCore’s official overview, logos, and quick facts for press and partner requests.',
  alternates: {
    canonical: 'https://stonecore.io/press-kit',
  },
  openGraph: {
    title: 'Media Kit | StoneCore',
    url: 'https://stonecore.io/press-kit',
    type: 'article',
    description: 'Official assets, overview, and quick facts for StoneCore.',
    images: [
      {
        url: '/og/stonecore-og.png',
        width: 1200,
        height: 630,
        alt: 'StoneCore media kit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@stonecore',
    creator: '@stonecore',
    title: 'Media Kit | StoneCore',
    description: 'Download StoneCore logos, overview, and press-ready facts.',
    images: ['/og/stonecore-og.png'],
  },
};

export default function PressKitPage() {
  return (
    <div className="bg-[#FAFAFA] text-[#171717] min-h-screen">
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="px-6 pb-24 pt-32 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1100px] space-y-12">
          <header className="space-y-6 text-center">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Media Kit</h1>
            <p className="text-lg text-[#404040] md:text-xl">
              Official assets to support coverage of StoneCore, its AI lab, and its SaaS portfolio.
            </p>
            <div className="flex flex-col items-center gap-2 text-sm text-[#404040] md:flex-row md:justify-center md:gap-6">
              <span>Media contact: <a className="underline text-green-500 hover:text-green-600" href="mailto:press@stonecore.io">press@stonecore.io</a></span>
              <span>Briefings: <a className="underline text-green-500 hover:text-green-600" href="#briefings">See topics</a></span>
            </div>
          </header>

          <section className="grid gap-6 md:grid-cols-2">
            {assets.map((asset) => {
              const isExternal = asset.href.startsWith('http');
              const isDownload = asset.download === true;

              const content = (
                <>
                  <span className="text-lg font-semibold">{asset.label}</span>
                  <p className="text-sm text-[#404040]">{asset.description}</p>
                  <span className="text-sm font-semibold text-green-500">Access</span>
                </>
              );

              if (isExternal || isDownload) {
                return (
                  <a
                    key={asset.label}
                    href={asset.href}
                    className={assetCardClass}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    download={isDownload}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link key={asset.label} href={asset.href} className={assetCardClass}>
                  {content}
                </Link>
              );
            })}
          </section>

          <section id="quick-facts" className={sectionCardClass}>
            <h2 className="text-2xl font-semibold">Quick Facts</h2>
            <ul className="grid gap-4 sm:grid-cols-2 text-[#404040]">
              <li><strong>Business name:</strong> StoneCore</li>
              <li><strong>DBA:</strong> StoneCore</li>
              <li><strong>Industry:</strong> AI software / SaaS</li>
              <li><strong>Support address:</strong> 28 Geary Street, San Francisco, CA US</li>
              <li><strong>Statement descriptor:</strong> STONECORE.IO</li>
              <li><strong>Focus:</strong> AI lab + SaaS portfolio</li>
            </ul>
          </section>

          <section id="overview" className={sectionCardClass}>
            <h2 className="text-2xl font-semibold">Company Overview</h2>
            <p className="text-[#404040]">
              StoneCore is a holding company and AI lab that builds a portfolio of SaaS products. We originate ideas
              from applied research, validate them with design partners, and scale the strongest products into durable,
              independently operated businesses.
            </p>
            <p className="text-[#404040]">
              Our teams focus on applied AI, product strategy, and go-to-market execution. We are building shared
              infrastructure, evaluation tooling, and operational playbooks across the portfolio while keeping
              reliability and trust at the center.
            </p>
          </section>

          <section id="briefings" className={sectionCardClass}>
            <h2 className="text-2xl font-semibold">Briefing Topics</h2>
            <ul className="space-y-3 text-[#404040]">
              <li><strong>AI productization</strong> from research to revenue in weeks, not quarters.</li>
              <li><strong>Evaluation-first AI</strong> for safe, reliable automation at scale.</li>
              <li><strong>Holding company model</strong> for building durable SaaS portfolios.</li>
            </ul>
          </section>

          <section className="space-y-3 rounded-2xl bg-[#F5F5F5] p-6 text-sm text-[#404040]">
            <p className="font-semibold">Request something specific?</p>
            <p>
              Email <a className="underline text-green-500 hover:text-green-600" href="mailto:press@stonecore.io">press@stonecore.io</a> with your deadline and required formats. We typically respond within one business day.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
