import React from 'react';
import {
  ArrowLeft,
  FileText,
  Mail,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { BreaksyLogo } from './BreaksyLogo';
import { BackToTopButton } from './BackToTopButton';

export type SubpageKind = 'privacy' | 'terms' | 'contact' | 'delete-account';

interface SubpageLayoutProps {
  activePage: SubpageKind;
  onBackToHome: () => void;
  onOpenDownload?: () => void;
  children: React.ReactNode;
}

export const SubpageLayout: React.FC<SubpageLayoutProps> = ({
  activePage,
  onBackToHome,
  onOpenDownload,
  children,
}) => {
  return (
    <div className="min-h-screen bg-transparent text-[#D7E2EA] font-sans selection:bg-purple-500/30 selection:text-white flex flex-col justify-between">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#060816]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 py-3 flex items-center justify-between gap-2">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 group cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
          >
            <BreaksyLogo size="sm" showText={false} />
            <span className="text-lg sm:text-xl font-black tracking-tight text-white uppercase heading-font group-hover:text-purple-300 transition-colors">
              Breaksy
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {activePage !== 'contact' && (
              <a
                href="#/contact"
                title="Contact Support"
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span className="hidden lg:inline">Contact</span>
              </a>
            )}
            {activePage !== 'delete-account' && (
              <a
                href="#/delete-account"
                title="Delete Account & Data"
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span className="hidden lg:inline">Delete Account</span>
              </a>
            )}
            {activePage !== 'privacy' && (
              <a
                href="#/privacy"
                title="Privacy Policy"
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="hidden md:inline">Privacy</span>
              </a>
            )}
            {activePage !== 'terms' && (
              <a
                href="#/terms"
                title="Terms & Conditions"
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span className="hidden md:inline">Terms</span>
              </a>
            )}
            <button
              onClick={onBackToHome}
              title="Back to Home"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              onClick={onOpenDownload}
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid rgba(255, 255, 255, 0.95)',
                outlineOffset: '-3px',
              }}
              className="px-3 sm:px-4 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] cursor-pointer shadow-md select-none inline-flex items-center justify-center whitespace-nowrap shrink-0"
            >
              Get App
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full bg-transparent border-t border-white/10 py-10 mt-16 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BreaksyLogo size="sm" showText={false} />
            <div>
              <span className="font-bold text-white tracking-wide uppercase heading-font">Breaksy</span>
              <p className="text-[11px] text-slate-400">Disconnect to Reconnect With Yourself</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            <button
              onClick={onBackToHome}
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-slate-400"
            >
              Home
            </button>
            <a
              href="#/contact"
              className={activePage === 'contact' ? 'text-purple-300 hover:text-white transition-colors' : 'hover:text-white transition-colors text-slate-400'}
            >
              Contact
            </a>
            <a
              href="#/delete-account"
              className={activePage === 'delete-account' ? 'text-rose-300 hover:text-white transition-colors' : 'hover:text-white transition-colors text-slate-400'}
            >
              Delete Account
            </a>
            <a
              href="#/terms"
              className={activePage === 'terms' ? 'text-purple-300 hover:text-white transition-colors' : 'hover:text-white transition-colors text-slate-400'}
            >
              Terms &amp; Conditions
            </a>
            <a
              href="#/privacy"
              className={activePage === 'privacy' ? 'text-purple-300 hover:text-white transition-colors' : 'hover:text-white transition-colors text-slate-400'}
            >
              Privacy Policy
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-purple-300 transition-colors cursor-pointer bg-transparent border-0 p-0 text-slate-400"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>

      <BackToTopButton />
    </div>
  );
};

