import React from 'react';
import {
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { BreaksyLogo } from './BreaksyLogo';
import { BunnyCloudGraphic } from './BunnyCloudGraphic';
import { BackToTopButton } from './BackToTopButton';

interface TermsPageProps {
  onBackToHome: () => void;
  onOpenDownload?: () => void;
}

const SectionHeading: React.FC<{ number: number; title: string }> = ({ number, title }) => (
  <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2.5">
    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 text-xs font-bold shrink-0">
      {number}
    </span>
    {title}
  </h2>
);

const BulletList: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="space-y-2.5 pl-1">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-2.5">
        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-2" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const EmailLink: React.FC = () => (
  <a
    href="mailto:breaksyapps@gmail.com"
    className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
  >
    breaksyapps@gmail.com
  </a>
);

const TABLE_OF_CONTENTS = [
  'Acceptance and changes to these Terms',
  'Eligibility and parental responsibility',
  'What Breaksy does',
  'Device permissions and app-blocking features',
  'Your responsibilities and acceptable use',
  'Accounts and profile features',
  'Third-party services and platforms',
  'Privacy and data handling',
  'Availability, compatibility and updates',
  'Intellectual property',
  'Feedback and user-submitted material',
  'Digital wellbeing and health disclaimer',
  'No guarantee; service provided as available',
  'Limitation of liability',
  'Suspension and termination',
  'Changes to the App and these Terms',
  'Governing law and disputes',
  'General provisions',
  'Contact',
];

export const TermsPage: React.FC<TermsPageProps> = ({
  onBackToHome,
  onOpenDownload,
}) => {
  const scrollToSection = (sectionId: string) => {
    const lenis = (window as unknown as {
      __lenis?: { scrollTo: (target: string, options?: { offset?: number }) => void };
    }).__lenis;
    if (lenis) {
      lenis.scrollTo(`#${sectionId}`, { offset: -24 });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-[#D7E2EA] font-sans selection:bg-purple-500/30 selection:text-white flex flex-col justify-between">
      {/* 1. Header / Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#060816]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 py-3 flex items-center justify-between gap-2">
          {/* Logo links back to home */}
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 group cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
          >
            <BreaksyLogo size="sm" showText={false} />
            <span className="text-lg sm:text-xl font-black tracking-tight text-white uppercase heading-font group-hover:text-purple-300 transition-colors">
              Breaksy
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href="#/privacy"
              title="Privacy Policy"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="hidden md:inline">Privacy Policy</span>
              <span className="hidden xs:inline md:hidden">Privacy</span>
            </a>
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

      {/* 2. Main Page Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Hero Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <BunnyCloudGraphic size="lg" className="mb-4" />

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-2">
            Breaksy Terms &amp; Conditions
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-1">
            Terms governing your use of the Breaksy application
          </p>

          {/* Metadata line */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-400">
            <span><strong className="text-slate-300">Developer:</strong> breaksy</span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Support &amp; Privacy Contact:</strong> <EmailLink /></span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Governing Country:</strong> Pakistan</span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Effective Date:</strong> 30 November 2026</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full">
          {/* Quick Intro & About these Terms */}
          <div className="mb-10 pl-4 border-l-2 border-purple-500/60 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
            <span className="text-white font-semibold block uppercase tracking-wider text-xs">
              Disconnect to Reconnect With Yourself.
            </span>
            <p>Please read these Terms carefully before using Breaksy.</p>
          </div>

          <section className="pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider mb-4">
              About these Terms
            </h2>
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                These Terms &amp; Conditions (the &ldquo;Terms&rdquo;) govern your access to and use of the Breaksy mobile application (the &ldquo;App&rdquo;), together with any related features or services made available by breaksy (&ldquo;Breaksy&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;). By downloading, installing, accessing or using the App, you agree to these Terms. If you do not agree, do not use the App.
              </p>
              <p>
                These Terms are intended to explain the rules for using Breaksy. They do not replace the privacy information shown in the App or in our{' '}
                <a href="#/privacy" className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                . The Privacy Policy explains how personal information and technical data may be handled.
              </p>
            </div>
          </section>

          {/* Table of Contents */}
          <section className="pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10">
            <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider mb-4">
              Contents
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-slate-300">
              {TABLE_OF_CONTENTS.map((title, idx) => {
                const sectionNumber = idx + 1;
                return (
                  <li key={sectionNumber}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(`sec-${sectionNumber}`)}
                      className="text-left hover:text-purple-300 transition-colors cursor-pointer bg-transparent border-0 p-0 inline-flex items-baseline gap-2"
                    >
                      <span className="text-purple-400 font-semibold tabular-nums">{sectionNumber}.</span>
                      <span>{title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Section 1 */}
          <section
            id="sec-1"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={1} title="Acceptance and changes to these Terms" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                By using the App, you confirm that you have read and understood these Terms and agree to follow them. If you use the App on behalf of another person or organisation, you confirm that you are authorised to accept these Terms on their behalf.
              </p>
              <p>
                We may update these Terms from time to time. When we do, we will update the effective date above and, where appropriate, provide notice in the App or through another reasonable channel. Changes apply from the date stated in the updated Terms. If you continue using the App after an update takes effect, that continued use indicates acceptance of the updated Terms. If you do not agree, stop using the App.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section
            id="sec-2"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={2} title="Eligibility and parental responsibility" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy is intended for general digital-wellbeing use and is not designed to provide services specifically to children. If you are under the age at which you can legally accept these Terms in your place of residence, you may use the App only with the involvement and permission of a parent or legal guardian, where permitted by applicable law.
              </p>
              <p>
                A parent or legal guardian who permits a minor to use the App is responsible for the minor&rsquo;s use and for helping them understand these Terms. Do not use the App if doing so would violate a law or restriction that applies to you.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section
            id="sec-3"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={3} title="What Breaksy does" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy is a digital-wellbeing application intended to help users make more intentional choices about phone use. Depending on the version of the App, device compatibility and features enabled by the user, the App may include tools such as:
              </p>
              <BulletList
                items={[
                  'app-boundary or app-blocking features for apps selected by the user;',
                  'screen-time or app-usage awareness features;',
                  'mini-games or other activities associated with an app-unlock flow;',
                  'breathing, gratitude, reflection or similar wellbeing activities; and',
                  'reminders, progress displays or other habit-support features.',
                ]}
              />
              <p className="pt-1">
                Feature availability may change between versions, devices and operating-system releases. A feature described in marketing material may not be available in every version or on every device. We do not promise that every listed feature will be continuously available.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section
            id="sec-4"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={4} title="Device permissions and app-blocking features" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Some Breaksy features may require you to grant Android permissions or enable special device settings. Depending on the version and features you choose to use, these may include Accessibility access, Usage Access, permission to display over other apps, notification permission, permission to run at startup, vibration, or internet access.
              </p>
              <p>
                Where Android AccessibilityService or another monitoring permission is used for an app-boundary feature, it is intended to support the feature explained in the App&rsquo;s own permission disclosure—for example, detecting that a selected app is in the foreground so Breaksy can present an interruption or block screen. You should review the in-App disclosure and the Android system permission screen before enabling any permission.
              </p>
              <p>
                You choose whether to grant permissions. If you decline or later revoke a permission, the related feature may not work or may become unavailable. Do not enable a permission unless you understand its purpose. The exact technical operation and data handling of a permission are governed by the in-App disclosure, the current App configuration and the{' '}
                <a href="#/privacy" className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                .
              </p>
              <p>
                App blocking is a support feature, not a security control or parental-control guarantee. It may be affected by Android versions, manufacturer settings, battery optimisation, other applications, operating-system restrictions, user changes or technical failures. Breaksy does not guarantee that a selected app will always be blocked or that all app usage will be detected accurately.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section
            id="sec-5"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={5} title="Your responsibilities and acceptable use" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                You agree to use Breaksy lawfully and in a way that does not interfere with other people&rsquo;s rights or the operation of the App. You must not:
              </p>
              <BulletList
                items={[
                  'use the App to violate any applicable law, regulation, court order or third-party right;',
                  'attempt to disrupt, damage, overload, reverse engineer, decompile or gain unauthorised access to the App or its systems, except to the extent such restriction is prohibited by law;',
                  'circumvent technical safeguards or misuse permissions in a way that harms the App, another user or a third party;',
                  'use the App to distribute malware, spam, unlawful material or harmful code; or',
                  'misrepresent your identity or interfere with another person’s use of the App.',
                ]}
              />
              <p className="pt-1">
                You are responsible for your device, its security, the permissions you grant, and any settings you configure. You should keep your device&rsquo;s operating system and security software reasonably up to date.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section
            id="sec-6"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={6} title="Accounts and profile features" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Some versions or releases of Breaksy may offer optional account, sign-in, profile or synchronisation functionality. This section applies only if such a feature is presented to you in the version you use.
              </p>
              <p>
                If account functionality is available, you must provide information that is accurate to the extent requested, keep your sign-in credentials confidential, and promptly tell us if you believe your account has been accessed without permission. You are responsible for activity carried out through your account, except to the extent caused by our breach or otherwise provided by applicable law.
              </p>
              <p>
                Account creation, cloud storage, synchronisation, account deletion and related processing may depend on the services and configuration active in your version of the App. Do not assume that data is backed up or synchronised unless the App clearly confirms that feature. For information about personal information associated with an account, consult the{' '}
                <a href="#/privacy" className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors">
                  Privacy Policy
                </a>{' '}
                or contact us at <EmailLink />.
              </p>
              <p>
                If the App does not offer account functionality in your version, this section does not require you to create an account.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section
            id="sec-7"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={7} title="Third-party services and platforms" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy may rely on third-party platforms, software development kits or services to provide certain functions. Depending on the version and configuration, these may include Google Play services and Google Firebase components for functions such as analytics, crash reporting, authentication, messaging or data storage, and Google AdMob or another advertising service if advertising is enabled.
              </p>
              <p>
                The presence of a third-party software component in an installation package does not necessarily mean that the component is active or that it collects or transmits data in your use of the App. The services actually used may vary by release and configuration. Where a third party processes information, its own terms and privacy practices may also apply. We do not control third-party services and are not responsible for their independent acts or omissions, subject always to rights that cannot be excluded under applicable law.
              </p>
              <p>
                Your use of the App through Google Play is also subject to the applicable terms and policies of Google Play and your device provider.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section
            id="sec-8"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={8} title="Privacy and data handling" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Your privacy matters. The separate Breaksy{' '}
                <a href="#/privacy" className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors">
                  Privacy Policy
                </a>{' '}
                describes the categories of information that may be processed, the purposes of processing, permissions, third-party services, retention and available privacy choices. Please read it together with these Terms.
              </p>
              <p>
                The App&rsquo;s actual data practices depend on the version installed, the permissions you grant, the features you use and the services enabled in that release. We do not make a blanket promise in these Terms that all information remains on your device, that no information is transmitted, or that every third-party SDK is active. The Privacy Policy and in-App disclosures should accurately describe the production build.
              </p>
              <p>
                You can contact us about privacy questions or requests at <EmailLink />. Any rights or choices available to you under applicable data-protection or consumer law remain unaffected by these Terms.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section
            id="sec-9"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={9} title="Availability, compatibility and updates" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                We may update, modify, suspend or discontinue all or part of the App to maintain, improve, secure or support it, or for operational, legal or other legitimate reasons. Some updates may be required for continued use. We do not guarantee that the App will be available without interruption, error or delay.
              </p>
              <p>
                Compatibility may depend on your device model, Android version, manufacturer settings, network connection, available storage and third-party services. You are responsible for data charges, connectivity and device requirements associated with downloading and using the App.
              </p>
              <p>
                We may not be able to support older devices or operating-system versions indefinitely. If an update changes or removes a feature, we will act in accordance with applicable law.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section
            id="sec-10"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={10} title="Intellectual property" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                The App and its original content, design, branding, graphics, interface elements, software and other materials are owned by or licensed to Breaksy and are protected by applicable intellectual-property laws. These Terms do not transfer ownership of those rights to you.
              </p>
              <p>
                Subject to your compliance with these Terms, we grant you a limited, personal, non-exclusive, non-transferable and revocable licence to install and use the App for your own lawful, non-commercial purposes on a device you own or control, subject to the applicable app-store rules.
              </p>
              <p>
                You may not copy, sell, rent, sublicense, distribute, modify or create derivative works from the App except where we have given written permission or applicable law expressly permits it. Third-party components remain subject to their own licences.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section
            id="sec-11"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={11} title="Feedback and user-submitted material" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                If you send us suggestions, ideas, bug reports or other feedback, you allow us to use that feedback to maintain and improve Breaksy without payment or obligation to you, to the extent permitted by law. This does not transfer ownership of your pre-existing intellectual property.
              </p>
              <p>
                If a feature allows you to submit content, you remain responsible for that content and must have the rights and permissions needed to provide it. Do not submit unlawful, abusive, misleading, infringing or confidential material that you are not authorised to share. We may remove or restrict content where reasonably necessary to operate the App or comply with law.
              </p>
            </div>
          </section>

          {/* Section 12 */}
          <section
            id="sec-12"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={12} title="Digital wellbeing and health disclaimer" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy is a general digital-wellbeing and habit-support tool. It is not a medical device, healthcare provider, diagnostic service, therapy service or emergency service. Activities such as breathing, gratitude, reflection, meditation or app blocking are provided for general informational and self-care purposes only.
              </p>
              <p>
                The App does not diagnose, prevent, treat or cure addiction, anxiety, depression or any other medical or mental-health condition. It is not a substitute for advice, diagnosis or treatment from a qualified healthcare professional. If you have a health concern, seek advice from an appropriately qualified professional. If you believe you may be in immediate danger or need urgent help, contact local emergency services or a qualified support provider.
              </p>
              <p>
                Individual experiences differ. We do not guarantee that using Breaksy will reduce screen time, improve sleep, improve mental health, change behaviour or produce any particular result.
              </p>
            </div>
          </section>

          {/* Section 13 */}
          <section
            id="sec-13"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={13} title="No guarantee; service provided as available" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                To the maximum extent permitted by applicable law, the App is provided on an &ldquo;as available&rdquo; and &ldquo;as is&rdquo; basis. We do not warrant that the App will be uninterrupted, error-free, compatible with every device, free from all harmful components, or capable of meeting every user&rsquo;s needs.
              </p>
              <p>
                Nothing in these Terms excludes a warranty, condition, consumer right or other protection that cannot lawfully be excluded or limited in your circumstances.
              </p>
            </div>
          </section>

          {/* Section 14 */}
          <section
            id="sec-14"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={14} title="Limitation of liability" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                To the maximum extent permitted by applicable law, Breaksy will not be liable for indirect, incidental, special, exemplary or consequential loss, or for loss of profits, revenue, business opportunity, goodwill, data or anticipated savings arising from or related to your use of, or inability to use, the App.
              </p>
              <p>
                To the maximum extent permitted by applicable law, Breaksy&rsquo;s total liability for claims arising out of or relating to the App or these Terms will be limited to the amount, if any, that you paid directly to Breaksy for the App during the twelve (12) months before the event giving rise to the claim. If you paid nothing directly to Breaksy, this limitation will apply only to the extent permitted by law and will not create a zero-liability result where that would be unlawful.
              </p>
              <p>
                These limitations do not apply to liability that cannot legally be excluded or limited, including any liability that applicable law requires to remain with us. Nothing in this section limits rights or remedies that cannot be waived under applicable consumer-protection law.
              </p>
            </div>
          </section>

          {/* Section 15 */}
          <section
            id="sec-15"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={15} title="Suspension and termination" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                You may stop using Breaksy at any time by uninstalling it or ceasing to access it. If the App offers an account, you may also use any account-deletion process presented in the App or contact us for assistance.
              </p>
              <p>
                We may suspend or restrict access to all or part of the App where reasonably necessary for security, maintenance, suspected misuse, legal compliance, or a material breach of these Terms. Where reasonably practicable and lawful, we will provide notice or an opportunity to resolve the issue.
              </p>
              <p>
                Provisions that by their nature should continue after use ends—including intellectual-property provisions, disclaimers, limitations of liability, governing law and accrued rights—will continue to apply.
              </p>
            </div>
          </section>

          {/* Section 16 */}
          <section
            id="sec-16"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={16} title="Changes to the App and these Terms" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                We may add, change or remove features, including app-blocking methods, activities, integrations or third-party services. We may also revise these Terms to reflect changes in the App, law or our operations. The latest version made available by us will replace earlier versions from its stated effective date.
              </p>
              <p>
                If a change materially affects your rights or obligations, we will take reasonable steps to bring it to your attention where required by applicable law. Your continued use after the effective date of a revised version constitutes acceptance only to the extent permitted by applicable law.
              </p>
            </div>
          </section>

          {/* Section 17 */}
          <section
            id="sec-17"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={17} title="Governing law and disputes" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                These Terms are governed by the laws of Pakistan, without regard to conflict-of-law rules, except to the extent that mandatory laws applicable to you require otherwise.
              </p>
              <p>
                Any dispute arising out of or relating to these Terms or the App will be subject to the jurisdiction of the competent courts in Pakistan, subject to any mandatory consumer-protection rights, statutory forums or jurisdictional rules that apply to you. Nothing in this section prevents you from exercising a right that cannot lawfully be waived or restricted.
              </p>
            </div>
          </section>

          {/* Section 18 */}
          <section
            id="sec-18"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={18} title="General provisions" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                <strong className="text-white font-medium">Entire agreement.</strong> These Terms, together with the{' '}
                <a href="#/privacy" className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors">
                  Privacy Policy
                </a>{' '}
                and any additional terms presented for a particular feature, form the agreement between you and Breaksy concerning your use of the App.
              </p>
              <p>
                <strong className="text-white font-medium">Severability.</strong> If any provision is found unenforceable, it will be limited or removed only to the extent necessary, and the remaining provisions will continue in effect.
              </p>
              <p>
                <strong className="text-white font-medium">No waiver.</strong> A failure or delay in enforcing a provision is not a waiver of that provision or any other right.
              </p>
              <p>
                <strong className="text-white font-medium">Assignment.</strong> You may not transfer your rights or obligations under these Terms without our prior written consent. We may transfer our rights and obligations as part of a lawful reorganisation or transfer of the App, provided that doing so does not remove rights that applicable law protects.
              </p>
              <p>
                <strong className="text-white font-medium">Language.</strong> If these Terms are translated, the English version will govern to the extent permitted by applicable law and in the event of an inconsistency.
              </p>
            </div>
          </section>

          {/* Section 19 */}
          <section
            id="sec-19"
            className="scroll-mt-24 pb-8 sm:pb-10"
          >
            <SectionHeading number={19} title="Contact" />
            <div className="space-y-2 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                If you have questions about these Terms, need support, or want to raise a privacy-related request, contact:
              </p>
              <p>
                <strong className="text-white font-medium">Developer:</strong> breaksy
              </p>
              <p>
                <strong className="text-white font-medium">Email:</strong> <EmailLink />
              </p>
              <p>
                <strong className="text-white font-medium">Website:</strong>{' '}
                <a
                  href="https://www.breaksyapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-300 underline underline-offset-2 hover:text-white transition-colors"
                >
                  www.breaksyapp.com
                </a>
              </p>
              <p className="pt-1 text-slate-400 text-sm">
                No business street address has been supplied and none is stated in this document.
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* 3. Footer */}
      <footer className="w-full bg-transparent border-t border-white/10 py-10 mt-16 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BreaksyLogo size="sm" showText={false} />
            <div>
              <span className="font-bold text-white tracking-wide uppercase heading-font">Breaksy</span>
              <p className="text-[11px] text-slate-400">Disconnect to Reconnect With Yourself</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              onClick={onBackToHome}
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-slate-400"
            >
              Home
            </button>
            <span className="text-white/20">•</span>
            <a href="#/terms" className="text-purple-300 hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
            <span className="text-white/20">•</span>
            <a href="#/privacy" className="hover:text-white transition-colors text-slate-400">
              Privacy Policy
            </a>
            <span className="text-white/20">•</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-purple-300 transition-colors cursor-pointer bg-transparent border-0 p-0 text-slate-400"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <BackToTopButton />
    </div>
  );
};
