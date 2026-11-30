import React from 'react';
import {
  ArrowLeft,
  FileText,
} from 'lucide-react';
import { BreaksyLogo } from './BreaksyLogo';
import { BunnyCloudGraphic } from './BunnyCloudGraphic';
import { BackToTopButton } from './BackToTopButton';

interface PrivacyPolicyPageProps {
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

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackToHome,
  onOpenDownload,
}) => {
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
              href="#/terms"
              title="Terms & Conditions"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="hidden md:inline">Terms &amp; Conditions</span>
              <span className="hidden xs:inline md:hidden">Terms</span>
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
            Breaksy Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-1">
            How Breaksy may collect, use, disclose and protect information
          </p>

          {/* Metadata line */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-400">
            <span><strong className="text-slate-300">Developer:</strong> breaksy</span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Privacy Contact:</strong> <EmailLink /></span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Governing Country:</strong> Pakistan</span>
            <span className="text-white/20">•</span>
            <span><strong className="text-slate-300">Effective Date:</strong> 30 November 2026</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full">
          {/* Quick Intro Callout */}
          <div className="mb-10 pl-4 border-l-2 border-emerald-500/60 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <span className="text-white font-semibold block mb-1 uppercase tracking-wider text-xs">
              Disconnect to Reconnect With Yourself.
            </span>
            This policy should be read with the disclosures shown inside the App and the permissions you choose to enable.
          </div>

          {/* Section 1 */}
          <section
            id="sec-1"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={1} title="Introduction" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                This Privacy Policy explains how breaksy (&ldquo;Breaksy&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) may handle information when you use the Breaksy mobile application (the &ldquo;App&rdquo;). It applies to the App and related features made available by Breaksy.
              </p>
              <p>
                Breaksy is a digital-wellbeing application designed to help users make more intentional choices about phone use. Depending on the release and the features you use, the App may include selected-app blocking, screen-time awareness, mini-games or other activities, breathing exercises, gratitude or reflection features, reminders and progress tools.
              </p>
              <p>
                The App&rsquo;s actual data practices depend on the version installed, your device, permissions you grant, features you use, and third-party services enabled in that release. This policy distinguishes between information that may be processed by a feature and information that is confirmed to be collected or transmitted. The presence of a software development kit or code component in an APK does not, by itself, prove that it is active or transmitting data.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section
            id="sec-2"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={2} title="Information that may be processed" />
            <div className="space-y-6 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <div className="space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.1 App settings and selected-app information
                </h3>
                <p>
                  If you use app-boundary or blocking features, the App may process the list of apps you select, your blocking preferences, schedules or duration settings, and related configuration. These details are needed to apply the choices you make. Where these settings are stored locally, they remain on your device unless a feature or service in your version sends them elsewhere.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.2 App-usage and device activity information
                </h3>
                <p>
                  If you enable screen-time or app-monitoring features, the App may access information made available by Android about app usage or foreground-app activity, such as application identifiers (package names), usage events or time-related information. This access is used to provide the selected monitoring, awareness or blocking feature.
                </p>
                <p>
                  The AccessibilityService declaration supplied for Breaksy describes foreground-app detection for the app-blocking function, with the service configured not to retrieve window content. It states that package names are compared with the selected-app list on-device and are not stored, transmitted or shared through that AccessibilityService. This description is specific to the declared service and should be kept accurate for every active service and release. Other monitoring mechanisms or future changes must be described separately if they process additional information.
                </p>
                <div className="pl-4 border-l-2 border-purple-500/60 text-purple-200">
                  <p>
                    Breaksy does not need the content of your messages, passwords, keystrokes, photographs or the text displayed inside other apps to provide the described foreground-app blocking function. Do not infer from this statement that all other app features or third-party components are incapable of processing separate technical data.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.3 Account and profile information
                </h3>
                <p>
                  Some versions or releases may present optional account, sign-in, profile or synchronisation features. If you choose to use such a feature, information you provide—such as an email address, authentication identifier, profile details or account-related settings—may be processed to provide that functionality. The exact fields, storage location, service providers and retention depend on the production configuration.
                </p>
                <p>
                  If your version does not offer account functionality, you are not required to create an account to use the features available in that version. Do not assume that local settings are backed up or synchronised unless the App explicitly tells you that synchronisation is enabled.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.4 Diagnostics, analytics and technical information
                </h3>
                <p>
                  If analytics or crash-reporting services are enabled in your version, the App or its service providers may process technical information such as app version, device model, operating-system version, language, crash traces, performance events, approximate timestamps, diagnostic logs, installation or app-instance identifiers, and interactions with app features. These details may be used to understand stability, diagnose errors, maintain security and improve the App.
                </p>
                <p>
                  Firebase Analytics and Firebase Crashlytics components have been identified among the APK resources. Their inclusion in the package does not establish whether collection is enabled, what events are configured, or what data is actually sent. The live release configuration must be checked before this policy is treated as a complete description of those services.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.5 Notifications
                </h3>
                <p>
                  If you enable notifications and the relevant messaging service is active, the App may process a device or messaging token and notification preferences to deliver reminders or service messages. Firebase Cloud Messaging components have been identified in the APK, but their presence alone does not confirm that push notifications are currently configured or delivered.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  2.6 Advertising information
                </h3>
                <p>
                  If advertising is enabled in your version, an advertising provider such as Google AdMob may process information used to deliver, measure or limit advertisements. Depending on the provider&rsquo;s configuration, applicable platform settings and your choices, this may include advertising identifiers, IP address, device or app information, ad interactions, diagnostics and approximate location inferred from an IP address. Personalised advertising may be subject to your device and provider settings.
                </p>
                <p>
                  AdMob has been referenced in the previously supplied policy material, but the active production configuration and advertising behaviour have not been independently verified here. This section applies only if advertising is actually enabled in the version you use.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section
            id="sec-3"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={3} title="How information may be used" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>Depending on the feature and configuration, information may be used to:</p>
              <BulletList
                items={[
                  'apply the app-blocking settings and app boundaries you choose;',
                  'provide screen-time or app-usage awareness features;',
                  'operate optional account, profile or synchronisation functions, if available;',
                  'send reminders or notifications where enabled;',
                  'diagnose crashes, troubleshoot errors, maintain security and improve reliability, where diagnostic services are enabled;',
                  'understand feature performance and usage trends, where analytics are enabled;',
                  'deliver, measure or limit advertising, where advertising is enabled; and',
                  'respond to support, privacy, legal or safety requests.',
                ]}
              />
              <p className="pt-1">
                We do not describe Breaksy as a medical service and do not use this policy to make claims that the App diagnoses or treats a health condition.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section
            id="sec-4"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={4} title="Android permissions and why they may be needed" />
            <div className="space-y-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                The App may request the following permissions or special Android access depending on your version and the features you choose:
              </p>

              <div className="overflow-x-auto my-6">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/20 text-white font-semibold uppercase tracking-wider text-[11px] sm:text-xs">
                      <th className="py-3 pr-4">Permission / Access</th>
                      <th className="py-3 pl-4">Potential Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Accessibility access
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May detect when a selected app becomes foregrounded so Breaksy can display its app-boundary or block screen. The in-App disclosure should explain this before the system settings screen is opened.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Usage Access
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May read Android usage information to provide screen-time or app-usage awareness features, where implemented.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Display over other apps
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May allow a Breaksy interruption or block screen to appear above another app.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Notifications
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May deliver reminders, alerts or other notifications if enabled.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Run at startup / background operation
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May help restore an enabled blocking or reminder feature after the device restarts, where implemented.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Internet access
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May connect to online services needed by enabled features, diagnostics, messaging, advertising or account functions.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-medium text-white whitespace-nowrap align-top">
                        Vibration
                      </td>
                      <td className="py-3.5 pl-4 text-slate-300 align-top">
                        May provide haptic feedback for supported interactions.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                You control whether to grant optional permissions through Android settings. If you decline or revoke a permission, the related feature may not work. Permission names and availability can vary by Android version and device manufacturer. We do not claim that every permission listed above is requested by every version of Breaksy.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section
            id="sec-5"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={5} title="Where information is stored and who may receive it" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Some settings and feature data may be stored locally on your device. If optional online functions are enabled, information may also be processed by service providers that support those functions. The exact storage location and recipients depend on the production build and its configuration.
              </p>
              <p>Potential service providers include:</p>
              <BulletList
                items={[
                  'Google Play and Android platform services, for app distribution, permission controls and platform functionality;',
                  'Google Firebase services, if enabled, for functions such as authentication, analytics, crash reporting, messaging or cloud data storage; and',
                  'Google AdMob or another advertising provider, if advertising is enabled.',
                ]}
              />
              <p>
                We do not sell personal information as that term is commonly understood. We do not claim that no information is ever shared: information may be disclosed to a service provider when a feature that relies on that provider is active, or where disclosure is otherwise permitted or required by law. The applicable provider may process information under its own privacy policy and terms.
              </p>
              <p>
                The presence of Firebase or AdMob resources in the APK is not proof that a particular service is active. Before publishing this policy, the developer should verify the production SDK configuration, enabled events, network requests, data destinations and Google Play Data safety declarations.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section
            id="sec-6"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={6} title="AccessibilityService and app monitoring" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy is a digital-wellbeing app, not an accessibility tool intended primarily to assist people with disabilities. An AccessibilityService may be used for the app-blocking feature to detect foreground-app changes and show a Breaksy interruption when a user-selected app is opened.
              </p>
              <div className="pl-4 border-l-2 border-purple-500/60 text-purple-200">
                <p>
                  The supplied Accessibility declaration describes the service as using window-state change events and package-name information, with canRetrieveWindowContent set to false. It states that the package name is checked against the user&rsquo;s selected blocked-app list on-device and is not stored, transmitted or shared through that service. This is the declared design description, not an independent network audit of every app component.
                </p>
              </div>
              <p>
                The App should show a clear in-App disclosure explaining the use before directing you to Android Accessibility settings, and should offer a genuine choice to decline. The system permission screen and the in-App disclosure should be read before enabling access.
              </p>
              <p>
                If the App includes another monitoring service, such as a screen-time plugin service, its purpose and data handling must also be accurately disclosed. If the implementation changes or additional information is collected, this section must be updated.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section
            id="sec-7"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={7} title="Legal bases and choices" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Where applicable privacy law requires a legal basis for processing, the relevant basis may include your consent (for example, when you enable a permission or optional feature), performance of a service you request, legitimate interests such as securing and improving the App, or compliance with a legal obligation. The appropriate basis depends on the specific processing and applicable law.
              </p>
              <p>
                You can generally manage Android permissions through your device settings, adjust notification preferences, use available advertising controls, and stop using a feature. Revoking a permission may not undo processing that occurred before revocation.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section
            id="sec-8"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={8} title="Data retention and deletion" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>Retention depends on where information is stored and which features are enabled:</p>
              <BulletList
                items={[
                  'Local app settings and activity data may remain on your device until you delete them within the App (if that option exists), clear the App’s storage, or uninstall the App. Uninstalling may not remove information already stored by a third-party service.',
                  'If an account or cloud feature is enabled, associated information may be retained while the account or feature remains active and for a reasonable period afterward for security, backup, dispute-resolution or legal-compliance purposes.',
                  'Diagnostics, analytics, messaging and advertising data may be retained by the relevant provider under its own retention settings and policies.',
                ]}
              />
              <p>
                We have not verified the exact retention periods configured for each third-party service, so no fixed provider retention period is promised here. You may contact us at <EmailLink /> to ask about a privacy request. If account deletion is available in your version, use the in-App deletion process where provided or contact us for assistance. Deleting the App from your device does not necessarily delete server-side data or data held independently by third-party providers.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section
            id="sec-9"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={9} title="Children’s privacy" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Breaksy is not designed specifically for children and we do not knowingly seek to collect personal information from children in circumstances where parental consent is required. If you are a parent or guardian and believe a child has provided personal information to Breaksy, contact us at <EmailLink />. We will review the request and take appropriate steps as required by applicable law.
              </p>
              <p>
                The appropriate age threshold and consent requirements may vary by jurisdiction. Parents and guardians should supervise a minor&rsquo;s use of the App.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section
            id="sec-10"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={10} title="Security" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                We use reasonable measures intended to protect information processed through Breaksy, taking account of the nature of the information and the App&rsquo;s design. No app, device, network transmission or storage system can be guaranteed to be completely secure. You should protect your device, use current security updates and avoid sharing account credentials if account functionality is available.
              </p>
              <p>
                Where third-party providers process information, their security practices and systems are also relevant. We cannot guarantee the security of systems that we do not operate.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section
            id="sec-11"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={11} title="International processing" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                If an enabled third-party service processes information, that information may be handled on servers located outside Pakistan, depending on the provider&rsquo;s infrastructure and configuration. Applicable safeguards and requirements depend on the law that applies and the service provider&rsquo;s arrangements. We do not specify a particular country or transfer mechanism where it has not been verified.
              </p>
            </div>
          </section>

          {/* Section 12 */}
          <section
            id="sec-12"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={12} title="Your privacy rights" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Depending on your location and applicable law, you may have rights to request access to, correction of, deletion of, restriction of or information about certain personal data, or to withdraw consent where processing is based on consent. You may also have a right to complain to a competent authority.
              </p>
              <p>
                To make a request, email <EmailLink />. Please describe the request and provide enough information for us to understand and respond. We may need to verify your identity or ask for clarification. We will respond in accordance with applicable law. These rights may be subject to legal exceptions and may not apply to information held independently by third-party providers.
              </p>
            </div>
          </section>

          {/* Section 13 */}
          <section
            id="sec-13"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={13} title="Third-party links and services" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                The App or our website may link to third-party websites, services or app-store pages. Those services are operated independently and have their own privacy policies. We encourage you to review those policies. This Privacy Policy does not govern third-party websites or services that we do not control.
              </p>
            </div>
          </section>

          {/* Section 14 */}
          <section
            id="sec-14"
            className="scroll-mt-24 pb-8 sm:pb-10 mb-8 sm:mb-10 border-b border-white/10"
          >
            <SectionHeading number={14} title="Changes to this Privacy Policy" />
            <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                We may update this Privacy Policy when the App, its features, service providers or legal requirements change. We will revise the effective date and, where appropriate, provide notice in the App or through another reasonable channel. The latest version should be made available at the Privacy Policy link associated with the App. Please review it periodically.
              </p>
            </div>
          </section>

          {/* Section 15 */}
          <section
            id="sec-15"
            className="scroll-mt-24 pb-8 sm:pb-10"
          >
            <SectionHeading number={15} title="Contact us" />
            <div className="space-y-2 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>For privacy questions, requests or concerns, contact:</p>
              <p>
                <strong className="text-white font-medium">Developer:</strong> breaksy
              </p>
              <p>
                <strong className="text-white font-medium">Privacy email:</strong> <EmailLink />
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
                No business street address has been supplied and none is stated in this policy.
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
            <a href="#/terms" className="hover:text-white transition-colors text-slate-400">
              Terms &amp; Conditions
            </a>
            <span className="text-white/20">•</span>
            <a href="#/privacy" className="text-purple-300 hover:text-white transition-colors">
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
