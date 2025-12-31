'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState, FormEvent, ChangeEvent, ReactNode } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PiNewspaperLight } from 'react-icons/pi';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

type FaqItem = {
  question: string;
  answer: string;
  richAnswer?: ReactNode;
};

const pressLinks = [
  {
    outlet: 'StoneCore Lab Briefs',
    description: 'Research notes on evaluation-first AI systems and real-world reliability.',
    date: 'Ongoing',
    href: 'https://stonecore.io/insights',
  },
  {
    outlet: 'Portfolio Updates',
    description: 'Progress on the SaaS portfolio and product incubation pipeline.',
    date: 'Ongoing',
    href: 'https://stonecore.io/company',
  },
  {
    outlet: 'Company Overview',
    description: 'Operating model, governance, and support for product teams.',
    date: 'Ongoing',
    href: 'https://stonecore.io/support',
  },
];

const faqItems: FaqItem[] = [
  {
    question: 'What is StoneCore?',
    answer:
      'StoneCore is a holding company and AI lab building a portfolio of AI-native SaaS products for mission-critical workflows.',
  },
  {
    question: 'Are you a venture fund?',
    answer:
      'No. We are operators and long-term owners. We build and scale products with shared platform and operating support.',
  },
  {
    question: 'How do you create new products?',
    answer:
      'We start with applied research, co-design with partners, validate ROI, and then spin successful concepts into standalone SaaS teams.',
  },
  {
    question: 'Can we partner or pitch a product?',
    answer: 'Yes. Reach out through the form below or email hello@stonecore.io.',
    richAnswer: (
      <>
        Yes. Reach out through the form below or email{' '}
        <a
          className="underline text-green-500 transition-colors duration-200 hover:text-green-600"
          href="mailto:hello@stonecore.io"
        >
          hello@stonecore.io
        </a>
        .
      </>
    ),
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://stonecore.io/#faq',
  about: {
    '@type': 'Organization',
    '@id': 'https://stonecore.io/#organization',
    name: 'StoneCore',
  },
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePageClient() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const successTimerRef = useRef<number | null>(null);

  const clearSuccessTimer = () => {
    if (successTimerRef.current !== null) {
      window.clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }
  };

  const handleInputChange = (field: keyof ContactFormState) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (formStatus !== 'idle') {
      setFormStatus('idle');
      setFormError(null);
    }
    if (showSuccess) {
      clearSuccessTimer();
      setShowSuccess(false);
    }
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const triggerSuccessLoop = () => {
    clearSuccessTimer();
    setFormStatus('success');
    setFormData({
      name: '',
      email: '',
      message: '',
    });
    setShowSuccess(true);
    successTimerRef.current = window.setTimeout(() => {
      setShowSuccess(false);
      setFormStatus('idle');
      successTimerRef.current = null;
    }, 5000);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { name, email, message } = formData;
    clearSuccessTimer();
    setShowSuccess(false);
    setFormStatus('loading');
    setFormError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        let errorMessage = 'Unable to send your message. Please try again.';
        try {
          const data = await response.json();
          if (typeof data?.error === 'string') {
            errorMessage = data.error;
          }
        } catch {
          // ignore JSON parse errors and use default message
        }
        setFormError(errorMessage);
        setFormStatus('error');
        return;
      }

      triggerSuccessLoop();
    } catch (error) {
      console.error('Contact form submission failed', error);
      setFormError('Something went wrong while sending your message. Please try again.');
      setFormStatus('error');
      setShowSuccess(false);
      clearSuccessTimer();
    }
  };

  useEffect(() => {
    return () => {
      clearSuccessTimer();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      <section id="home" className="pt-24 pb-24 md:pt-32 md:pb-32 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold text-[#171717] leading-tight tracking-tight">
                StoneCore
              </h1>
              <p className="text-xl md:text-2xl text-[#404040] leading-relaxed max-w-xl">
                AI lab + SaaS holding company building durable, AI-native software.
              </p>
              {/* <div className="inline-flex items-center gap-2 text-[#404040] bg-white px-4 py-2 rounded-full border border-[#E5E5E5]">
                <MapPin size={18} className="text-green-500" />
                <span>Based in San Francisco</span>
              </div> */}
            </div>
            <div className="relative order-first md:order-last">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-2xl border border-[#E5E5E5] bg-gradient-to-br from-[#F5F5F5] via-white to-[#EAEAEA] shadow-md flex items-center justify-center text-xs uppercase tracking-[0.35em] text-[#9CA3AF]">
                  StoneCore Lab
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid gap-12 items-start">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">
                About
              </h2>
              <div className="space-y-4 text-lg text-[#404040] leading-relaxed">
                <p>
                  StoneCore is a holding company and AI lab focused on building a portfolio of SaaS products. We
                  turn applied research into production-grade software and hold the strongest products for the
                  long term.
                </p>
                <p>
                  Our lab explores AI systems for automation, decision support, and knowledge workflows. We design
                  every product with evaluation-first development, human-in-the-loop safeguards, and measurable
                  business outcomes in mind.
                </p>
                <p>
                  We partner with operators and domain experts to launch new companies, build shared
                  infrastructure, and scale go-to-market execution across the portfolio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="py-24 px-6 md:px-12 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">Portfolio</h2>
          </div>

          <div className="space-y-8">
            <article className="bg-white rounded-2xl p-8 md:p-12 transition-all duration-250 hover:shadow-md">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-semibold text-[#171717]">StoneCore Labs</h3>
                </div>
                <p className="text-lg text-[#404040] leading-relaxed">
                  Applied research and rapid prototyping for AI-native workflows. We evaluate reliability,
                  safety, and ROI before incubating products into dedicated teams.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {[
                    { label: 'Research', href: 'https://stonecore.io/insights' },
                    { label: 'Lab notes', href: 'https://stonecore.io/lab' },
                    { label: 'Partner', href: 'https://stonecore.io/#contact' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] text-[#171717] border border-[#E5E5E5] hover:border-green-500 hover:text-green-500 transition-colors duration-200"
                    >
                      {link.label}
                      <ExternalLink size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>

            <article className="bg-white rounded-2xl p-8 md:p-12 transition-all duration-250 hover:shadow-md">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-semibold text-[#171717]">SaaS Portfolio</h3>
                </div>
                <p className="text-lg text-[#404040] leading-relaxed">
                  A growing set of AI-native SaaS products serving finance, operations, and customer intelligence
                  teams. Each product operates independently with shared platform support.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {[
                    { label: 'Portfolio', href: 'https://stonecore.io/company' },
                    { label: 'Briefs', href: 'https://stonecore.io/insights' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] text-[#171717] border border-[#E5E5E5] hover:border-green-500 hover:text-green-500 transition-colors duration-200"
                    >
                      {link.label}
                      <ExternalLink size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>

            <article className="bg-white rounded-2xl p-8 md:p-12 transition-all duration-250 hover:shadow-md">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-semibold text-[#171717]">StoneCore Platform</h3>
                </div>
                <p className="text-lg text-[#404040] leading-relaxed">
                  Shared infrastructure for data pipelines, model evaluation, security, and compliance. We are
                  building the platform to keep product teams fast without compromising reliability.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {[
                    { label: 'Operating model', href: 'https://stonecore.io/company' },
                    { label: 'Capabilities', href: 'https://stonecore.io/company' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] text-[#171717] border border-[#E5E5E5] hover:border-green-500 hover:text-green-500 transition-colors duration-200"
                    >
                      {link.label}
                      <ExternalLink size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="answers" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">FAQ</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {faqItems.map((item) => (
              <article key={item.question} className="bg-[#F5F5F5] rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="text-xl font-semibold text-[#171717]">{item.question}</h3>
                <p className="mt-3 text-base text-[#404040] leading-relaxed">
                  {item.richAnswer ?? item.answer}
                </p>
              </article>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/press-kit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500 text-green-500 font-semibold transition-colors duration-200 hover:bg-green-600 hover:text-white"
            >
              View the media kit
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section id="press" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">Highlights</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {pressLinks.map((item) => (
              <a
                key={item.outlet}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F5F5F5] rounded-2xl p-6 transition-all duration-250 hover:shadow-md flex flex-col gap-3"
              >
                <div className="flex items-center gap-3 text-[#171717] font-semibold">
                  <PiNewspaperLight size={20} />
                  <span>{item.outlet}</span>
                </div>
                <p className="text-base text-[#171717] leading-relaxed">{item.description}</p>
                <span className="text-sm text-[#737373]">{item.date}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 md:px-12 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-4xl mx-auto space-y-12 text-center">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-[#171717] leading-tight">Contact</h2>
              <p className="text-lg text-[#404040]">
                Partnerships, pilot programs, and talent — we’d love to hear from you.
              </p>
            </div>

            <div className="relative group">
              <form
                id="contact-form"
                onSubmit={handleContactSubmit}
                className={`bg-white rounded-2xl p-8 text-left space-y-6 shadow-none transition-opacity duration-500 transition-shadow group-hover:shadow-lg ${
                  showSuccess ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-[#171717]">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      className="w-full rounded-lg bg-[#FAFAFA] px-4 py-3 text-base text-[#171717] focus:outline-none focus:ring-2 focus:ring-green-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-[#171717]">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      className="w-full rounded-lg bg-[#FAFAFA] px-4 py-3 text-base text-[#171717] focus:outline-none focus:ring-2 focus:ring-green-300"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-[#171717]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange('message')}
                    maxLength={5000}
                    className="w-full rounded-lg bg-[#FAFAFA] px-4 py-3 text-base text-[#171717] focus:outline-none focus:ring-2 focus:ring-green-300 peer"
                  />
                  <span
                    className="block text-xs text-[#737373] opacity-0 transition-opacity duration-200 ease-in-out text-right peer-focus:opacity-100"
                    data-char-count
                    aria-live="polite"
                  >
                    {formData.message.length}/5000
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formStatus === 'loading'}
                    className="inline-flex items-center gap-2 h-12 px-0 bg-transparent font-semibold text-base text-green-500 transition-colors duration-200 hover:text-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-300 disabled:opacity-60 disabled:hover:text-green-500"
                  >
                    {formStatus === 'loading' ? 'Sending...' : 'Submit'}
                    {formStatus !== 'loading' && <ArrowRight size={18} />}
                  </button>
                  {formStatus === 'error' && formError && (
                    <span className="text-sm font-medium text-[#DC2626]">
                      {formError}
                    </span>
                  )}
                </div>
              </form>
              <div
                className={`absolute inset-0 flex items-center justify-center rounded-2xl bg-white p-8 text-center shadow-none transition-shadow group-hover:shadow-lg ${
                  showSuccess ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                style={{
                  transitionProperty: 'opacity',
                  transitionDuration: showSuccess ? '1000ms' : '500ms',
                  transitionTimingFunction: showSuccess ? 'ease-out' : 'ease-in',
                }}
                role="status"
                aria-live="polite"
              >
                <p className="text-2xl font-semibold text-[#171717d1]">Thank you for your submission.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
