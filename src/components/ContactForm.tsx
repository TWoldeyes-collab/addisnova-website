import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { services } from '../data/services';

/**
 * Drop your Web3Forms access key here to make the form live
 * (https://web3forms.com — free). While it's empty, the form runs in
 * demo mode and shows a success state without sending anything.
 */
const WEB3FORMS_ACCESS_KEY = '';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    const form = event.currentTarget;
    const data = new FormData(form);

    // Demo mode: no key configured yet.
    if (!WEB3FORMS_ACCESS_KEY) {
      await new Promise((r) => setTimeout(r, 700));
      setStatus('success');
      form.reset();
      return;
    }

    try {
      data.append('access_key', WEB3FORMS_ACCESS_KEY);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <CheckCircle2 className="size-12 text-cyan" aria-hidden />
        <h3 className="mt-4 text-xl font-semibold text-navy-900">
          Thanks — we’ll be in touch
        </h3>
        <p className="mt-2 text-ink">
          Your message has been received. A member of our team will reach out shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-royal hover:text-royal-bright"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
            placeholder="Company (optional)"
          />
        </Field>
        <Field label="Service of interest" htmlFor="service">
          <select id="service" name="service" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="How can we help?" htmlFor="message">
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className={`${inputClass} resize-y`}
            placeholder="Tell us about your project or team needs…"
          />
        </Field>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600">
          Something went wrong sending your message. Please try again or email us
          directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-royal/25 transition-colors hover:bg-royal-bright disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-paper px-4 py-2.5 text-navy-900 placeholder:text-slate-400 transition-colors focus:border-royal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20';

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy-900">{label}</span>
      {children}
    </label>
  );
}
