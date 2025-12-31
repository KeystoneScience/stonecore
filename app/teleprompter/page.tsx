import type { Metadata } from 'next';
import { Suspense } from 'react';

import { TeleprompterClient } from '@/components/teleprompter/TeleprompterClient';

export const metadata: Metadata = {
  title: 'Teleprompter for Notion embeds',
  description:
    'A lightweight teleprompter you can paste into Notion with /embed. Load your script, hit play, and auto-scroll through your lines.',
  alternates: {
    canonical: 'https://stonecore.io/teleprompter',
  },
};

export default function TeleprompterPage() {
  return (
    <Suspense fallback={null}>
      <TeleprompterClient />
    </Suspense>
  );
}
