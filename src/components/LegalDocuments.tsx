import { useEffect, useRef } from 'react';
import { X, ShieldCheck, FileText, Stethoscope } from 'lucide-react';

export type LegalDocument = 'privacy' | 'terms' | 'medical';
type Props = { open: LegalDocument | null; onClose: () => void };

const documents: Record<LegalDocument, { title: string; icon: typeof ShieldCheck; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    icon: ShieldCheck,
    sections: [
      { heading: 'Who provides PLASTQUEST', body: 'PLASTQUEST is an educational application for plastic surgery learning and examination preparation. The legal publisher name, registered address and privacy contact must be completed in the App Store developer information before public release. This policy applies to information processed through the application.' },
      { heading: 'Information we process', body: 'When you create an account, we process your name, email address and authentication/session information. When you use the app, we process learning progress, flashcard review state, case and examination results, scores, weak-point records, and account preferences that you choose to sync. Text you submit to AI features, including questions and candidate answers, is sent to the configured AI provider to generate educational responses. If you subscribe, purchase and entitlement identifiers and subscription event information are processed to provide and maintain access.' },
      { heading: 'Why we use information', body: 'We use information to authenticate you, synchronise your progress, provide learning and AI features, manage subscriptions and restore purchases, protect the service, troubleshoot errors, and meet legal obligations. We do not sell personal information.' },
      { heading: 'Service providers and disclosures', body: 'The service uses Cloudflare for application hosting and database storage, Cloudflare Workers AI for optional voice dictation and transcription, Google for optional Google OAuth sign-in, Google Gemini for AI-generated educational responses, RevenueCat for subscription management, and Apple for App Store payment processing. Information is shared with a provider only as needed for the feature you use. Each provider processes information under its own terms and privacy documentation. AI text you submit is transmitted to Google Gemini for processing; voice data is processed by Cloudflare Workers AI when you use optional dictation/transcription.' },
      { heading: 'Storage and retention', body: 'Account and learning records are retained while your account is active. You can request deletion from Account settings; the authenticated deletion endpoint removes the account, linked learning/progress records, entitlement records, AI evaluation records and stored RevenueCat webhook event records from the PLASTQUEST database. Apple and RevenueCat may retain transaction or legally required records under their own policies. Limited security logs or backups may persist for a reasonable period where required for security, dispute resolution or legal compliance.' },
      { heading: 'Your choices and rights', body: 'You can use available account controls to update your profile, sync progress or request account deletion. Depending on your location, you may also have rights to access, correct, export, restrict or object to certain processing, and to complain to your data protection authority. Subscription cancellation is managed through your Apple account settings; deleting a PLASTQUEST account does not itself cancel an Apple subscription.' },
      { heading: 'Security and international processing', body: 'We use authenticated sessions and access controls to protect account-scoped information. Service providers may process information in countries other than your own, subject to their applicable safeguards and legal requirements. No internet transmission or storage system can be guaranteed completely secure.' },
      { heading: 'Policy updates and contact', body: 'This policy may be updated as the service changes. The current version will be made available in the app. For privacy requests, use the developer contact information shown on the PLASTQUEST App Store listing. The publisher must add its legal name, address and dedicated privacy contact before release.' }
    ]
  },
  terms: {
    title: 'Terms of Use',
    icon: FileText,
    sections: [
      { heading: 'Acceptance and eligibility', body: 'By using PLASTQUEST, you agree to these Terms. If you do not agree, do not use the application. You must be legally able to enter into a binding agreement in your jurisdiction. If you use the app on behalf of an organisation, you confirm that you are authorised to accept these Terms for it.' },
      { heading: 'Educational purpose only', body: 'PLASTQUEST provides educational content and examination-practice tools for learning. It is not a clinical decision-support system, medical device, patient-specific recommendation service or substitute for formal training, specialist supervision, local protocols, or independent professional judgement. You remain responsible for all clinical decisions and patient care.' },
      { heading: 'Accounts and acceptable use', body: 'You are responsible for keeping your sign-in credentials secure and for activity under your account. Do not misuse the service, interfere with its security, attempt unauthorised access, or use the application in a way that infringes another person’s rights. Do not upload, enter or otherwise submit identifiable patient information, patient photographs, medical record numbers or confidential clinical records anywhere in PLASTQUEST, including its AI features.' },
      { heading: 'Content and intellectual property', body: 'The application, software, interface, branding and original PLASTQUEST materials are protected by applicable intellectual-property laws. You may use the service for your personal educational purposes. You must not copy, redistribute, reverse engineer or commercially exploit the application except where the law permits or the publisher has authorised it. Third-party materials remain subject to their respective rights and licences.' },
      { heading: 'AI-generated material', body: 'AI-generated responses may be incomplete, inaccurate, outdated or unsuitable for a particular context. They are provided as study aids, not verified clinical instructions. You must independently verify medical information against authoritative sources and applicable guidance. Do not rely on AI output to diagnose or treat a patient.' },
      { heading: 'Subscriptions and billing', body: 'If paid plans become available, prices, billing periods, trial terms and renewal details will be shown by the App Store before purchase. Payment is charged to your Apple account. Subscriptions renew automatically unless cancelled in your Apple account settings at least 24 hours before the current period ends. Manage or cancel subscriptions through Apple. Restore Purchases attempts to recover eligible transactions for the signed-in store account. Deleting your PLASTQUEST account does not automatically cancel an active App Store subscription.' },
      { heading: 'Availability, disclaimers and liability', body: 'We may update, suspend or discontinue features to maintain or improve the service. To the extent permitted by law, the application is provided “as is” and “as available” without warranties that it will be uninterrupted, error-free or suitable for a particular purpose. Nothing in these Terms excludes liability that cannot legally be excluded, including mandatory consumer rights.' },
      { heading: 'Changes and contact', body: 'We may update these Terms when the service or law changes. Continued use after an update takes effect constitutes acceptance where permitted by law. The publisher’s legal identity, address and contact details must be supplied in the App Store listing before public release.' }
    ]
  },
  medical: {
    title: 'Medical Disclaimer',
    icon: Stethoscope,
    sections: [
      { heading: 'Educational use only', body: 'PLASTQUEST is designed for medical education, revision and examination preparation. It does not provide medical advice, diagnosis, treatment recommendations or patient-specific clinical decision support.' },
      { heading: 'Not a substitute for clinical judgement', body: 'The content, cases, model answers and AI-generated responses must not replace independent clinical judgement, current evidence, local policies, institutional protocols, specialist supervision, multidisciplinary discussion or the informed decisions of the treating team.' },
      { heading: 'Verify before clinical use', body: 'Medical knowledge, guidelines, drug information, devices and accepted practice may change. Content may contain errors or omissions. Always verify relevant information using current authoritative sources and follow applicable laws, professional standards and local protocols.' },
      { heading: 'No patient data', body: 'Do not enter identifiable patient information, patient photographs, medical record numbers or confidential clinical records into PLASTQUEST or its AI features.' },
      { heading: 'Responsibility', body: 'The healthcare professional remains solely responsible for patient assessment, investigations, treatment, consent, documentation, follow-up and clinical outcomes. In an emergency, use established emergency pathways and seek appropriate senior or specialist help.' }
    ]
  }
};

export default function LegalDocuments({ open, onClose }: Props) {
  const modalRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = modalRef.current;
    const focusable = () => dialog?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])') ?? [];
    focusable()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const nodes = Array.from(focusable()).filter(node => node.getAttribute('aria-hidden') !== 'true');
      if (!nodes.length) { event.preventDefault(); return; }
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previousFocus?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  const doc = documents[open];
  const Icon = doc.icon;
  return <div className="legal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={modalRef} tabIndex={-1} className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title">
      <header className="legal-header"><div><span><Icon size={15}/> PLASTQUEST LEGAL</span><h2 id="legal-title">{doc.title}</h2></div><button type="button" onClick={onClose} aria-label="Close legal document"><X size={19}/></button></header>
      <div className="legal-body">{doc.sections.map(section => <section key={section.heading}><h3>{section.heading}</h3><p>{section.body}</p></section>)}
        {open === 'terms' && <p className="legal-external-link">Apple Standard Licensed Application End User License Agreement: <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">View Apple Standard EULA</a>.</p>}
      </div>
      <footer className="legal-footer"><a className="legal-public-link" href={"/legal.html#" + open} target="_blank" rel="noreferrer">Open public legal page</a><button type="button" className="lesson-primary-action" onClick={onClose}>Close</button></footer>
    </section>
  </div>;
}
