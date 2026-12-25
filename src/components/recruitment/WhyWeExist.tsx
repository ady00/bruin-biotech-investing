export function WhyWeExist() {
  return (
    <section className="bg-[#7D000C] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-normal tracking-[-0.02em] leading-[1.05] text-4xl sm:text-5xl lg:text-6xl">Why We Exist</h2>
        <div className="mt-10 lg:mt-14 grid gap-12 md:grid-cols-2 lg:gap-24">
          <div>
            <h3 className="font-heading text-2xl mb-4">The Gap</h3>
            <p className="text-lg leading-relaxed text-white/85 text-pretty">
              UCLA has a strong track record of placing students into Wall Street and medical school, but there is a clear gap at the intersection of healthcare, biology, and investing. Many students with scientific backgrounds are not aware of careers in biotech investing or healthcare investment banking, while many students interested in finance do not realize they can specialize in healthcare.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-2xl mb-4">Our Solution</h3>
            <p className="text-lg leading-relaxed text-white/85 text-pretty">
              We exist to close that gap by building a community of like-minded students, providing exposure to the industry, and demystifying the recruiting process. Our goal is to equip members with the knowledge and network needed to break into investment banking and public markets investing within healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
