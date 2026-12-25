'use client';

import { useState } from 'react';

const field =
  'mt-2 block w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-base outline-none transition-colors focus:border-[#B00010]';

// The site has no mail server, so this hands a finished message to the visitor's own email app.
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const name = `${get('first')} ${get('last')}`;
    const from = [name, get('company'), get('email')].filter(Boolean).join('\n');
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(`${get('message')}\n\n${from}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="font-medium">
          First name
          <input name="first" required autoComplete="given-name" className={field} />
        </label>
        <label className="font-medium">
          Last name
          <input name="last" required autoComplete="family-name" className={field} />
        </label>
        <label className="font-medium sm:col-span-2">
          Company or school <span className="font-normal text-[var(--muted)]">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="font-medium sm:col-span-2">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="font-medium sm:col-span-2">
          Message
          <textarea name="message" required rows={6} className={`${field} resize-y`} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-8 w-full sm:w-auto rounded-full bg-[#B00010] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#8C000D]"
      >
        Send
      </button>
      <p className="mt-4 text-sm text-[var(--muted)]" aria-live="polite">
        {opened ? (
          <>
            Press send in your email app to finish. If nothing opened, write to{' '}
            <span className="select-all break-words font-medium text-[var(--foreground)]">{email}</span>.
          </>
        ) : (
          'Your email app will open with the message filled in, so it comes from your own address.'
        )}
      </p>
    </form>
  );
}
