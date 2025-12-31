import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight } from 'lucide-react';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  metadataBase: new URL('https://stonecore.io'),
  title: 'Insights',
  description:
    'Research briefs, product notes, and operating insights from the StoneCore AI lab.',
  alternates: {
    canonical: 'https://stonecore.io/insights',
  },
  openGraph: {
    title: 'Insights | StoneCore',
    description: 'Research briefs, product notes, and operating insights from StoneCore.',
    type: 'website',
    url: 'https://stonecore.io/insights',
    images: [
      {
        url: '/images/stonecore-hero.svg',
        width: 1200,
        height: 900,
        alt: 'StoneCore insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@stonecore',
    creator: '@stonecore',
    title: 'Insights | StoneCore',
    description: 'Research briefs, product notes, and operating insights from StoneCore.',
    images: ['/images/stonecore-hero.svg'],
  },
};

const heroImageSrc = '/images/stonecore-hero.svg';

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Insights',
  author: {
    '@type': 'Organization',
    name: 'StoneCore',
    url: 'https://stonecore.io/',
  },
  url: 'https://stonecore.io/insights',
  mainEntityOfPage: 'https://stonecore.io/insights',
  image: 'https://stonecore.io/images/stonecore-hero.svg',
};

const briefs = [
  {
    name: 'Evaluation & Reliability',
    description:
      'How we test AI systems before they touch production workflows.',
    href: 'https://stonecore.io/insights',
  },
  {
    name: 'Workflow Automation',
    description:
      'Agentic systems designed for high-impact business workflows.',
    href: 'https://stonecore.io/insights',
  },
  {
    name: 'Productization Playbook',
    description:
      'From research to SaaS: validation, design partners, and GTM.',
    href: 'https://stonecore.io/insights',
  },
];


const researchThemes = [
  {
    title: 'Applied Agents',
    description:
      'Task automation with guardrails, observability, and human-in-the-loop systems.',
    href: 'https://stonecore.io/company',
  },
  {
    title: 'Data & Infrastructure',
    description: 'Developing shared data pipelines, evaluation suites, and compliance tooling.',
    href: 'https://stonecore.io/company',
  },
];

export default function InsightsPage() {
  return (
    <>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <main className="bg-[#FAFAFA] text-[#171717]">
        <div className="pt-32 md:pt-36 pb-24 px-6 md:px-12 max-w-[1200px] mx-auto">
          <section className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                Insights
              </h1>
              <p className="text-xl md:text-2xl text-[#404040] leading-relaxed">
                Research briefs, product notes, and operating lessons from the StoneCore AI lab.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#briefs"
                  className="inline-flex items-center gap-2 text-green-500 font-semibold transition-colors duration-200 hover:text-green-600"
                >
                  Read briefs
                  <ArrowRight size={18} />
                </a>
                <a
                  href="/company"
                  className="inline-flex items-center gap-2 text-[#404040] font-medium transition-colors duration-200 hover:text-green-500"
                >
                  Operating model
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_32px_60px_-35px_rgba(0,0,0,0.45)]">
              <Image
                src={heroImageSrc}
                alt="StoneCore insights hero"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            </div>
          </section>
        </div>

        <section className="py-12 px-6 md:px-12 bg-white">
          <div className="max-w-[1000px] mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Overview</h2>
            <div className="space-y-4 text-lg leading-relaxed text-[#404040]">
              <p>
                StoneCore publishes concise briefs that document what we learn while building AI-native SaaS
                products. Each brief focuses on practical systems, repeatable workflows, and measurable outcomes.
              </p>
              <p>
                We prioritize evaluation-first development, strong data foundations, and thoughtful human-in-the-loop
                design so the products we launch are trusted in real-world operations.
              </p>
              <p>
                If you want early access to research or to co-design new products, reach out through the contact
                form below.
              </p>
            </div>
          </div>
        </section>

        <section id="briefs" className="py-24 px-6 md:px-12 bg-[#FAFAFA]">
          <div className="max-w-[1100px] mx-auto space-y-8">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold">Featured briefs</h2>
              <p className="text-lg text-[#404040] leading-relaxed max-w-2xl">
                A snapshot of current research and operating lessons from StoneCore labs.
              </p>
            </div>
              <div className="grid gap-8 md:grid-cols-3">
                {briefs.map((org) => (
                  <Link
                    key={org.name}
                    href={org.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl bg-white p-6 space-y-4 transition-colors duration-200 hover:bg-[#F5F5F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                  >
                    <h3 className="text-xl font-semibold text-[#171717] transition-colors duration-200">
                      {org.name}
                    </h3>
                    <p className="text-[#404040] leading-relaxed">{org.description}</p>
                    <span className="inline-flex items-center gap-2 text-green-500 font-semibold transition-opacity duration-200 ease-in-out group-hover:opacity-100" style={{ opacity: 0.82 }}>
                      Read brief
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
          </div>
        </section>

        <section id="themes" className="py-24 px-6 md:px-12 bg-white">
          <div className="max-w-[900px] mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Research themes</h2>
              <p className="text-lg text-[#404040]">
                The core focus areas guiding our lab and product incubation roadmap.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {researchThemes.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#FAFAFA] rounded-2xl p-6 transition-colors duration-200 hover:bg-[#F5F5F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                >
                  <div className="flex h-full flex-col">
                    <h3 className="text-xl font-semibold text-[#171717] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-[#404040] leading-relaxed mt-2 flex-1">{item.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-green-500 font-semibold">
                      Learn more
                      <ExternalLink size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
      </section>

    </main>
    <SiteFooter />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Insights',
            description: 'Research briefs and operating insights from StoneCore.',
            about: [
              { '@type': 'Thing', name: 'applied AI' },
              { '@type': 'Thing', name: 'SaaS portfolio' },
            ],
          }),
        }}
      />
    </>
  );
}
