import type { Metadata } from 'next';

import HomePageClient from '@/components/home/HomePageClient';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://stonecore.io/',
  },
};

export default function Home() {
  return <HomePageClient />;
}
