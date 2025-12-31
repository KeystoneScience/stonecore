'use client';

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BohemianBackground } from "@/components/BohemianBackground";

export default function LabPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-neutral-900 selection:bg-green-100 selection:text-green-900">
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, -10px); }
          50% { transform: translate(-5px, 15px); }
          75% { transform: translate(-15px, -5px); }
        }
      `}</style>

      <SiteHeader />

      <main className="flex-grow flex flex-col items-center justify-center p-8 relative overflow-hidden pt-32 pb-20">
        {/* Bohemian Background */}
        <BohemianBackground />

        <div className="z-10 w-full max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col items-center">
          <header className="mb-16 text-center space-y-6 relative">
            <h1 className="text-7xl md:text-9xl font-serif italic tracking-tight text-neutral-900 cursor-default drop-shadow-sm">
              StoneCore Lab
            </h1>
            <p className="text-lg md:text-xl text-neutral-700">
              Prototypes, demos, and internal tooling from the AI lab. Early builds live here before graduating
              into standalone products.
            </p>
          </header>

          {/* Card Container - Organic Shape */}
          <div className="w-full max-w-2xl p-4">
            <div className="relative group">
              {/* Soft Shadow */}
              <div
                className="absolute -inset-4 bg-[#E0E5D5] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl opacity-60 transition duration-500 group-hover:opacity-80"
              />

              {/* Card Content */}
              <div className="relative bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(44,62,44,0.06)] overflow-hidden border border-[#E0E5D5] transition-all duration-500 hover:shadow-[0_20px_40px_rgb(44,62,44,0.08)]"
                style={{ borderRadius: '24px 32px 28px 36px' }}
              >
                <div className="relative z-10 flex h-40 items-center justify-center text-sm uppercase tracking-[0.4em] text-neutral-500">
                  Demo Coming Soon
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
