import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SubpageLayout } from './SubpageLayout';
import { BunnyCloudGraphic } from './BunnyCloudGraphic';
import { soundEngine } from '../utils/audio';

interface ContactPageProps {
  onBackToHome: () => void;
  onOpenDownload?: () => void;
}

const SUPPORT_EMAIL = 'breaksyapps@gmail.com';

export const ContactPage: React.FC<ContactPageProps> = ({
  onBackToHome,
  onOpenDownload,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      soundEngine.playClick();
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <SubpageLayout
      activePage="contact"
      onBackToHome={onBackToHome}
      onOpenDownload={onOpenDownload}
    >
      {/* Hero Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <BunnyCloudGraphic size="lg" className="mb-4" />

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-2">
          Contact Breaksy
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-1 font-light leading-relaxed">
          Have a question about Breaksy, want to report an Android bug, share feedback, or ask a privacy question? Reach us directly below.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
          <span><strong className="text-slate-300">App:</strong> Breaksy</span>
          <span><strong className="text-slate-300">Developer:</strong> breaksy</span>
          <span>
            <strong className="text-slate-300">Email:</strong>{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>
          </span>
          <span><strong className="text-slate-300">Country:</strong> Pakistan</span>
        </div>
      </div>

      {/* Clean Centered Reading Layout */}
      <div className="max-w-3xl mx-auto w-full space-y-10 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
        {/* Primary Action */}
        <section className="pb-8 border-b border-white/10 space-y-5">
          <p>
            For general support, bug reports, feature suggestions, or privacy inquiries, email us directly at{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors font-normal"
            >
              {SUPPORT_EMAIL}
            </a>
            . We aim to respond within 24–48 hours.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              onClick={() => soundEngine.playClick()}
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 14px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
                outline: '2px solid rgba(255, 255, 255, 0.9)',
                outlineOffset: '-3px',
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              <Mail className="w-4 h-4" />
              <span>Email Support</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Account & Data Deletion */}
        <section className="pb-8 border-b border-white/10 space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
            Account &amp; Data Deletion
          </h2>
          <p>
            If you want to request deletion of your Breaksy account or associated data, please visit our{' '}
            <a
              href="#/delete-account"
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              Delete Account &amp; Data
            </a>{' '}
            page to submit your request via the official form.
          </p>
        </section>

        {/* Official Links */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
            Official Links
          </h2>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              Website:{' '}
              <a
                href="https://www.breaksyapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
              >
                www.breaksyapp.com
              </a>
            </span>
            <a
              href="#/privacy"
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#/terms"
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </p>
        </section>
      </div>
    </SubpageLayout>
  );
};
