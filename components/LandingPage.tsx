import Link from 'next/link';

/** Lo-Fi landing page. Used at "/" and (blurred) behind every auth card. */
export function LandingPage() {
  return (
    <div className="min-h-full bg-[#fafafa] font-helper text-[#2f2f2f]">
      {/* Header */}
      <header className="flex h-[65px] items-center bg-[#f5f5f5] px-6">
        <span className="h-6 w-[110px] shrink-0 bg-[#bdbdbd]" />

        <nav className="ml-[283px] hidden h-[18px] items-center gap-[33px] bg-white text-sm leading-[18px] text-[#777] md:flex">
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </nav>

        <div className="ml-auto flex items-center gap-6">
          <Link href="/login" className="text-sm leading-[18px] text-[#1a1a1a] hover:underline">
            Sign In
          </Link>
          <Link
            href="/login"
            className="flex h-[33px] items-center rounded bg-[#1c1c1c] px-4 text-sm leading-[18px] text-white hover:bg-[#333]"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-[1000px] flex-col items-center px-6 pt-[97px] text-center">
        <p className="text-xs uppercase leading-[14px] tracking-[1px] text-[#8a8a8a]">Placeholder eyebrow text</p>

        <h1 className="mt-5 max-w-[700px] text-[40px] font-bold leading-[48px] text-[#2f2f2f] md:text-[48px] md:leading-[58px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>

        <p className="mt-5 max-w-[540px] text-lg leading-[22px] text-[#6b6b6b]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>

        <div className="mt-5 flex items-start gap-3">
          <Link href="/login" className="flex h-[41px] w-[126px] items-center justify-center rounded bg-[#4a4a4a] text-sm text-white hover:bg-[#3a3a3a]">
            Get Started
          </Link>
          <Link href="#" className="flex h-[43px] w-[126px] items-center justify-center rounded border border-[#ccc] bg-white text-sm text-[#333] hover:bg-[#f5f5f5]">
            Learn More
          </Link>
        </div>

        <div className="mt-5 flex h-[300px] w-full items-center justify-center bg-[#d9d9d9] text-sm uppercase text-[#888] md:h-[460px]">
          Image placeholder
        </div>
      </section>
    </div>
  );
}