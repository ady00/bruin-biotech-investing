import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Bruin Biotech Investing',
};

const EMAIL = 'bruinbiotechinvesting@gmail.com';
const link =
  'inline-block py-1 underline decoration-[var(--border)] underline-offset-4 transition-colors hover:decoration-[#B00010]';

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 lg:pb-28 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div>
        <h1 className="font-heading font-normal tracking-[-0.025em] leading-[1.02] text-5xl sm:text-6xl lg:text-7xl">Contact Us</h1>

        <h2 className="mt-10 text-[var(--muted)]">For general inquiries</h2>
        <a href={`mailto:${EMAIL}`} className={`${link} text-lg break-words`}>
          {EMAIL}
        </a>

        <h2 className="mt-8 text-[var(--muted)]">Follow us</h2>
        <ul className="flex gap-6 text-lg">
          <li>
            <a href="https://www.instagram.com/bruinbiotechinvesting" target="_blank" rel="noopener noreferrer" className={link}>
              Instagram
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/company/bruinbiotechinvesting/" target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
      <ContactForm email={EMAIL} />
    </div>
  );
}
