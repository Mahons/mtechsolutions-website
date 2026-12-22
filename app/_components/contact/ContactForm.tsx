'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { trackEvent } from '../../_lib/analytics';
import { SITE } from '../../_lib/site';

/*
 * Contact form for a static site.
 *
 * - Submissions are POSTed as JSON to Formspark (SITE.formEndpoint), which emails them on.
 *   NEXT_PUBLIC_CONTACT_FORM_ENDPOINT overrides it at build time (set it to an empty string
 *   to fall back to opening the visitor's email app with the message pre-filled).
 * - If sending fails, the visitor is shown the email address to use instead.
 *
 * Spam protection: a honeypot field, a minimum time on page before submitting, and
 * server-side protection at the endpoint (configure it there). See README.
 */

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? SITE.formEndpoint;
const MIN_FILL_MS = 3000;
const SEND_TIMEOUT_MS = 20000;
const SEND_FAILED = 'Sorry, your message could not be sent. Please try again, or email me directly at';

export const ENQUIRY_TYPES = [
  { value: 'assessment', label: 'OpenShift architecture assessment' },
  { value: 'migration', label: '3scale migration assessment' },
  { value: 'consulting', label: 'Architecture advisory or consulting' },
  { value: 'contract', label: 'Focused design work or a partner engagement' },
  { value: 'other', label: 'Something else' },
] as const;

type Values = { name: string; email: string; organisation: string; enquiry: string; source: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Values, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'mailto' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  else if (v.name.length > 120) e.name = 'Name must be 120 characters or fewer.';
  if (!v.email.trim()) e.email = 'Enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter an email address in the format name@example.com.';
  if (v.organisation.length > 160) e.organisation = 'Organisation must be 160 characters or fewer.';
  if (!v.enquiry) e.enquiry = 'Choose what your enquiry is about.';
  if (v.message.trim().length < 20) e.message = 'Tell me a little more: at least 20 characters.';
  else if (v.message.length > 5000) e.message = 'Message must be 5,000 characters or fewer.';
  if (!v.consent) e.consent = 'Confirm that I can use these details to reply to you.';
  return e;
}

const ORDER: (keyof Values)[] = ['name', 'email', 'organisation', 'enquiry', 'message', 'consent'];

export default function ContactForm() {
  const params = useSearchParams();
  const formId = useId();
  const startedAt = useRef<number>(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Values>({ name: '', email: '', organisation: '', enquiry: '', source: '', message: '', consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  // Pre-select the enquiry type from links such as /contact/?enquiry=assessment
  useEffect(() => {
    const q = params?.get('enquiry');
    if (q && ENQUIRY_TYPES.some((t) => t.value === q)) setValues((v) => ({ ...v, enquiry: q }));
  }, [params]);

  useEffect(() => {
    if (status === 'success' || status === 'mailto' || status === 'error') statusRef.current?.focus();
  }, [status]);

  const id = (f: string) => `${formId}-${f}`;
  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement | null)?.value;
    const tooFast = Date.now() - startedAt.current < MIN_FILL_MS;

    const errs = validate(values);
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    // Likely a bot, so send nothing. Say so rather than faking success: autofill can trip
    // these checks, and a real person must not believe an unsent message has arrived.
    if (honeypot || tooFast) {
      setServerError(SEND_FAILED);
      setStatus('error');
      statusRef.current?.focus();
      return;
    }

    const enquiryLabel = ENQUIRY_TYPES.find((t) => t.value === values.enquiry)?.label ?? values.enquiry;

    if (!ENDPOINT) {
      const subject = `Website enquiry: ${enquiryLabel}`;
      const body = `${values.message}\n\n${values.name}${values.organisation ? `\n${values.organisation}` : ''}\n${values.email}${values.source ? `\nHeard about you: ${values.source}` : ''}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('submitting');
    setServerError('');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          organisation: values.organisation,
          enquiry: enquiryLabel,
          source: values.source,
          message: values.message,
        }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      trackEvent('generate_lead');
      setStatus('success');
    } catch {
      setServerError(SEND_FAILED);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[10px] border border-line bg-white p-8 outline-none">
        <h3 className="t-h3 text-text">Thank you. Your message has been sent.</h3>
        <p className="t-body mt-3 text-text-muted">I reply to every enquiry within one working day. If it is urgent, email {SITE.email}.</p>
      </div>
    );
  }

  const field = 'field-input';
  const describedBy = (k: keyof Values, hint?: boolean) =>
    [hint ? id(`${k}-hint`) : '', errors[k] ? id(`${k}-error`) : ''].filter(Boolean).join(' ') || undefined;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={id('intro')} className="space-y-6">
      <p id={id('intro')} className="t-small text-text-subtle">All fields are required unless marked optional.</p>

      {status === 'mailto' && (
        <div ref={statusRef} tabIndex={-1} role="status" className="rounded-md border border-brand-600 bg-paper p-4 t-small text-text outline-none">
          Your email app should now open with your message ready to send. If nothing happened, email{' '}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-600 underline">{SITE.email}</a> directly.
        </div>
      )}
      {status === 'error' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-md border border-danger bg-[#FEF3F2] p-4 t-small text-text outline-none">
          {serverError}{' '}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-600 underline">{SITE.email}</a>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className="field-label">Name</label>
          <input id={id('name')} name="name" type="text" autoComplete="name" maxLength={120} className={field}
            value={values.name} onChange={(e) => set('name', e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={describedBy('name')} />
          {errors.name && <p id={id('name-error')} className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={id('email')} className="field-label">Work email</label>
          <input id={id('email')} name="email" type="email" autoComplete="email" inputMode="email" className={field}
            value={values.email} onChange={(e) => set('email', e.target.value)}
            aria-invalid={!!errors.email} aria-describedby={describedBy('email')} />
          {errors.email && <p id={id('email-error')} className="field-error">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={id('organisation')} className="field-label">Organisation <span className="font-normal text-text-subtle">(optional)</span></label>
        <input id={id('organisation')} name="organisation" type="text" autoComplete="organization" maxLength={160} className={field}
          value={values.organisation} onChange={(e) => set('organisation', e.target.value)}
          aria-invalid={!!errors.organisation} aria-describedby={describedBy('organisation')} />
        {errors.organisation && <p id={id('organisation-error')} className="field-error">{errors.organisation}</p>}
      </div>

      <div>
        <label htmlFor={id('enquiry')} className="field-label">What is it about?</label>
        <select id={id('enquiry')} name="enquiry" className={field} value={values.enquiry} onChange={(e) => set('enquiry', e.target.value)}
          aria-invalid={!!errors.enquiry} aria-describedby={describedBy('enquiry')}>
          <option value="">Choose one</option>
          {ENQUIRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {errors.enquiry && <p id={id('enquiry-error')} className="field-error">{errors.enquiry}</p>}
      </div>

      <div>
        <label htmlFor={id('message')} className="field-label">Message</label>
        <p id={id('message-hint')} className="field-hint mt-1">Your platform, what you need and any timing. Please do not include confidential or security-sensitive details.</p>
        <textarea id={id('message')} name="message" rows={6} maxLength={5000} className={`${field} min-h-36`}
          value={values.message} onChange={(e) => set('message', e.target.value)}
          aria-invalid={!!errors.message} aria-describedby={describedBy('message', true)} />
        {errors.message && <p id={id('message-error')} className="field-error">{errors.message}</p>}
      </div>

      <div>
        <label htmlFor={id('source')} className="field-label">How did you hear about me? <span className="font-normal text-text-subtle">(optional)</span></label>
        <input id={id('source')} name="source" type="text" maxLength={160} className={field}
          value={values.source} onChange={(e) => set('source', e.target.value)} />
      </div>

      {/* Honeypot: hidden from people and assistive technology; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Leave this field empty</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input id={id('consent')} name="consent" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand-600"
            checked={values.consent} onChange={(e) => set('consent', e.target.checked)}
            aria-invalid={!!errors.consent} aria-describedby={describedBy('consent')} />
          <label htmlFor={id('consent')} className="t-small text-text">
            I agree that MTechSolutions can use these details to reply to my enquiry, as described in the{' '}
            <Link href="/privacy/" className="font-semibold text-brand-600 underline">privacy notice</Link>.
          </label>
        </div>
        {errors.consent && <p id={id('consent-error')} className="field-error">{errors.consent}</p>}
      </div>

      <button type="submit" className="btn btn-primary btn-lg w-full sm:w-auto" disabled={status === 'submitting'} aria-disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending…
          </>
        ) : ENDPOINT ? 'Send message' : 'Send message by email'}
      </button>
      <p className="sr-only" aria-live="polite">{status === 'submitting' ? 'Sending your message' : ''}</p>
    </form>
  );
}
