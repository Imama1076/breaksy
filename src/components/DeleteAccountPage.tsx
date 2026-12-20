import React from 'react';
import { ExternalLink, Trash2 } from 'lucide-react';
import { SubpageLayout } from './SubpageLayout';
import { BunnyCloudGraphic } from './BunnyCloudGraphic';
import { soundEngine } from '../utils/audio';

interface DeleteAccountPageProps {
  onBackToHome: () => void;
  onOpenDownload?: () => void;
}

const PRIVACY_EMAIL = 'breaksyapps@gmail.com';
const GOOGLE_DELETION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeU_PRo-DEVs2h9hi_h-q2CDDD1OWOyDcTMqdFERYqiPwe-6Q/viewform?usp=publish-editor';

export const DeleteAccountPage: React.FC<DeleteAccountPageProps> = ({
  onBackToHome,
  onOpenDownload,
}) => {
  return (
    <SubpageLayout
      activePage="delete-account"
      onBackToHome={onBackToHome}
      onOpenDownload={onOpenDownload}
    >
      {/* Hero Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <BunnyCloudGraphic size="lg" className="mb-4" />

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-2">
          Delete Account &amp; Data
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-1 font-light leading-relaxed">
          Request permanent deletion of your Breaksy account and associated data, or remove local data stored on your Android device.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
          <span><strong className="text-slate-300">App:</strong> Breaksy</span>
          <span><strong className="text-slate-300">Developer:</strong> breaksy</span>
          <span>
            <strong className="text-slate-300">Privacy Contact:</strong>{' '}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              {PRIVACY_EMAIL}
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
            If you want to permanently delete your Breaksy account or any associated cloud/profile data, click the button below to submit your request. Once received, we will verify your request and remove the applicable records, then confirm with you by email.
          </p>

          <div className="pt-1">
            <a
              href={GOOGLE_DELETION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 14px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
                outline: '2px solid rgba(255, 255, 255, 0.9)',
                outlineOffset: '-3px',
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Data</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </section>

        {/* What Gets Deleted & Retention */}
        <section className="pb-8 border-b border-white/10 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
            What Gets Deleted
          </h2>
          <p>
            Upon a verified request, any optional account details—such as your email address, authentication identifier, profile information, and cloud-synced settings—are permanently deleted.
          </p>
          <p>
            If diagnostics, analytics, messaging, or advertising services (such as Firebase or AdMob) are active in your build, data held independently by those providers is governed by their own retention policies. Limited records may also be retained where required for security, backup, dispute resolution, or legal compliance (see our{' '}
            <a
              href="#/privacy"
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            ).
          </p>
        </section>

        {/* Local On-Device Data */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider">
            Erase Local Device Data
          </h2>
          <p>
            If your version of Breaksy does not use an account, or if you also want to remove blocked-app lists and settings stored locally on your Android phone, open{' '}
            <strong className="text-white font-medium">Settings &gt; Apps &gt; Breaksy &gt; Storage &amp; cache &gt; Clear storage</strong>, or simply uninstall Breaksy.
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            For any privacy or deletion questions, contact{' '}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
            >
              {PRIVACY_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </SubpageLayout>
  );
};
