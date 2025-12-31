'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  useEffect,
  useRef,
  useState,
  MouseEvent,
  useCallback,
} from 'react';

const sectionOrder = ['home', 'about', 'work', 'answers', 'press', 'contact'] as const;

type SectionId = (typeof sectionOrder)[number];

const easePremium = 'cubic-bezier(0.22,1,0.36,1)';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const navListRef = useRef<HTMLDivElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [navIndicator, setNavIndicator] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    let frameRequest: number | null = null;

    const updateScrollState = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 24);

      if (isHome) {
        const scrollPosition = currentScrollY + 200;

        for (const section of sectionOrder) {
          const element = document.getElementById(section);
          if (element) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              setActiveSection((prev) => (prev === section ? prev : section));
              return;
            }
          }
        }
        setActiveSection('home');
      }
    };

    const handleScroll = () => {
      if (frameRequest === null) {
        frameRequest = window.requestAnimationFrame(() => {
          updateScrollState();
          frameRequest = null;
        });
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (frameRequest !== null) {
        window.cancelAnimationFrame(frameRequest);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setNavIndicator({ left: 0, width: 0, opacity: 0 });
      return;
    }

    const updateIndicator = () => {
      const container = navListRef.current;
      if (!container) {
        return;
      }

      const activeElement = container.querySelector<HTMLElement>(`[data-section="${activeSection}"]`);

      if (activeElement) {
        const containerRect = container.getBoundingClientRect();
        const activeRect = activeElement.getBoundingClientRect();

        setNavIndicator({
          left: activeRect.left - containerRect.left,
          width: activeRect.width,
          opacity: 1,
        });
      } else {
        setNavIndicator((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection, isHome, isScrolled]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) {
      closeMenu();
      return;
    }
    event.preventDefault();
    const element = document.getElementById('home');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  const handleSectionClick = (section: SectionId) => {
    if (!isHome) {
      return;
    }
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  const formatSectionLabel = (section: SectionId) => {
    switch (section) {
      case 'work':
        return 'Portfolio';
      case 'press':
        return 'Highlights';
      case 'answers':
        return 'FAQ';
      default:
        return section.charAt(0).toUpperCase() + section.slice(1);
    }
  };

  const mobileLinks: Array<{
    key: string;
    label: string;
    onClick?: () => void;
    href?: string;
  }> = sectionOrder.map((section) => ({
    key: section,
    label: formatSectionLabel(section),
    onClick: isHome ? () => handleSectionClick(section) : undefined,
    href: isHome ? undefined : `/#${section}`,
  }));
  mobileLinks.push({
    key: 'lab',
    label: 'Lab',
    onClick: undefined,
    href: '/lab',
  });
  mobileLinks.push({
    key: 'insights',
    label: 'Insights',
    onClick: undefined,
    href: '/insights',
  });
  mobileLinks.push({
    key: 'company',
    label: 'Company',
    onClick: undefined,
    href: '/company',
  });
  mobileLinks.push({
    key: 'support',
    label: 'Support',
    onClick: undefined,
    href: '/support',
  });

  const outerPositionClass = isMenuOpen ? 'top-0' : isScrolled ? 'top-4 md:top-6' : 'top-0';

  const containerClass = [
    `relative pointer-events-auto w-full flex items-center justify-between gap-4 md:gap-8 transition-all duration-700 ease-[${easePremium}]`,
    isMenuOpen
      ? 'max-w-[1200px] rounded-3xl border border-white/60 bg-white px-6 py-5 shadow-[0_24px_55px_-28px_rgba(17,17,17,0.5)] backdrop-blur-xl'
      : isScrolled
        ? 'max-w-[1080px] rounded-full border border-white/60 bg-white/90 px-6 md:px-9 py-3 shadow-[0_18px_45px_-24px_rgba(17,17,17,0.45)] backdrop-blur-xl'
        : 'max-w-[1200px] rounded-full border border-transparent bg-transparent px-6 md:px-12 py-6 shadow-none',
  ].join(' ');

  const lineBase = `absolute left-3 right-3 h-0.5 rounded-full bg-[#171717] transition-all duration-300 ease-[${easePremium}]`;

  return (
    <nav
      className={`fixed left-0 right-0 z-50 flex justify-center px-4 md:px-6 transition-all duration-700 ease-[${easePremium}] ${outerPositionClass}`}
    >
      <div className={containerClass}>
        <div className="flex w-full items-center justify-between gap-4 md:gap-8">
          <Link
            href="/"
            onClick={handleBrandClick}
            className={`font-bold text-[#171717] hover:text-green-500 transition-all duration-500 ease-[${easePremium}] ${isScrolled && !isMenuOpen ? 'text-xl' : 'text-2xl'
              }`}
          >
            StoneCore
          </Link>

          <div ref={navListRef} className="relative hidden items-center gap-8 md:flex">
            <span
              className="pointer-events-none absolute -bottom-1 h-0.5 rounded-full bg-green-500 transition-all duration-200 ease-out"
              style={{
                width: navIndicator.width,
                transform: `translateX(${navIndicator.left}px)`,
                opacity: navIndicator.opacity,
              }}
            />
            {sectionOrder.map((section) => {
              const label = formatSectionLabel(section);

              if (isHome) {
                return (
                  <button
                    key={section}
                    type="button"
                    onClick={() => handleSectionClick(section)}
                    data-section={section}
                    className={`relative pb-1 text-base font-medium transition-all duration-200 ${activeSection === section ? 'text-green-500' : 'text-[#404040] hover:text-green-500'
                      }`}
                  >
                    {label}
                  </button>
                );
              }

              return (
                <Link
                  key={section}
                  href={`/#${section}`}
                  data-section={section}
                  className="relative pb-1 text-base font-medium text-[#404040] transition-all duration-200 hover:text-green-500"
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/lab"
              className={`relative pb-1 text-base font-medium transition-all duration-200 ${pathname === '/lab' ? 'text-green-500' : 'text-[#404040] hover:text-green-500'
                }`}
            >
              Lab
            </Link>
            <Link
              href="/insights"
              className={`relative pb-1 text-base font-medium transition-all duration-200 ${pathname === '/insights' ? 'text-green-500' : 'text-[#404040] hover:text-green-500'
                }`}
            >
              Insights
            </Link>
            <Link
              href="/company"
              className={`relative pb-1 text-base font-medium transition-all duration-200 ${pathname === '/company' ? 'text-green-500' : 'text-[#404040] hover:text-green-500'
                }`}
            >
              Company
            </Link>
            <Link
              href="/support"
              className={`relative pb-1 text-base font-medium transition-all duration-200 ${pathname === '/support' ? 'text-green-500' : 'text-[#404040] hover:text-green-500'
                }`}
            >
              Support
            </Link>
          </div>

          <button
            type="button"
            className="relative ml-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/60 bg-white/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-green-200 hover:bg-white/90 active:scale-[0.97] md:ml-0 md:hidden"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className={`${lineBase} ${isMenuOpen ? 'top-1/2 rotate-45' : 'top-[30%]'}`} />
            <span className={`${lineBase} ${isMenuOpen ? 'opacity-0' : 'top-1/2'}`} />
            <span className={`${lineBase} ${isMenuOpen ? 'top-1/2 -rotate-45' : 'top-[70%]'}`} />
          </button>
        </div>

        <div
          className={`absolute left-1/2 top-full mt-3 w-full max-w-[20rem] -translate-x-1/2 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_24px_45px_-24px_rgba(17,17,17,0.45)] transition-all duration-300 ease-[${easePremium}] md:hidden ${isMenuOpen ? 'pointer-events-auto opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-2'
            }`}
          style={{ width: 'min(20rem, calc(100vw - 2.5rem))' }}
        >
          <div className="flex flex-col gap-2">
            {mobileLinks.map((link) => {
              if (link.onClick) {
                return (
                  <button
                    key={link.key}
                    type="button"
                    onClick={link.onClick}
                    className="w-full rounded-2xl bg-white/55 px-4 py-3 text-left text-base font-medium text-[#171717] transition-all duration-200 hover:bg-white/80 hover:text-green-500"
                  >
                    {link.label}
                  </button>
                );
              }
              return (
                <Link
                  key={link.key}
                  href={link.href ?? '#'}
                  onClick={closeMenu}
                  className="w-full rounded-2xl bg-white/55 px-4 py-3 text-base font-medium text-[#171717] transition-all duration-200 hover:bg-white/80 hover:text-green-500"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
