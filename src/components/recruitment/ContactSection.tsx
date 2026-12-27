import Link from 'next/link';

export function ContactSection() {
  return (
    <section className="py-16 px-4 text-center">
      <h2 className="font-heading text-3xl mb-4">Still have questions?</h2>
      <p className="text-[var(--muted)] mb-6">Reach out to us and we&apos;ll get back to you as soon as possible.</p>
      <Link
        href="/contact"
        className="inline-flex rounded-full bg-[#B00010] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#8C000D]"
      >
        Contact us
      </Link>
    </section>
  );
}
