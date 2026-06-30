import Link from "next/link";

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-teal-700">
          SymphAIny
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/platform" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Platform
          </Link>
          <a
            href="https://app.symphainy.io"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
          Intelligence that compounds.{" "}
          <span className="text-teal-600">Governance that&apos;s built in.</span>{" "}
          Humans that stay in control.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          SymphAIny is a governed intelligence platform where every operation
          improves the system, every decision is auditable, and human expertise
          is amplified — never replaced.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/platform"
            className="rounded-lg bg-teal-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-teal-700 transition-colors"
          >
            See the Platform
          </Link>
          <a
            href="#how-it-works"
            className="rounded-lg border border-slate-300 px-6 py-3 text-base font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors"
          >
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

function ProofStrip() {
  const cards = [
    {
      title: "Governed Execution",
      description:
        "Every operation passes through constitutional governance. No exceptions. No bypasses.",
    },
    {
      title: "Compounding Intelligence",
      description:
        "The system measurably improves with use. Every deployment makes it smarter.",
    },
    {
      title: "Coexistence by Design",
      description:
        "Humans and AI work as governed peers. AI earns its role through transparent, auditable performance.",
    },
  ];

  return (
    <section className="border-y border-slate-200 bg-white py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-slate-50 p-6"
          >
            <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryStatement() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Most AI platforms optimize for output.
          <br />
          <span className="text-teal-600">We optimize for improvement.</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Legacy AI Approach
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Static models deployed once</li>
              <li>Governance bolted on after</li>
              <li>Humans as fallback when AI fails</li>
              <li>Isolated per-client deployments</li>
              <li className="font-medium text-slate-500">
                Value: &ldquo;faster processing&rdquo;
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
              Compounding Intelligence
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li>Models that improve with every operation</li>
              <li>Governance as execution infrastructure</li>
              <li>Humans as governed peers who improve the system</li>
              <li>Cross-domain intelligence that transfers patterns</li>
              <li className="font-medium text-teal-700">
                Value: &ldquo;the system gets smarter every day&rdquo;
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-base italic text-slate-600">
          This is the difference between buying a tool and building an advantage
          that compounds.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Intent",
      description: "Define what you need — in natural language, through composition, or via API.",
    },
    {
      number: "2",
      title: "Governance",
      description:
        "Constitutional Runtime evaluates, authorizes, meters, and audits. Every operation.",
    },
    {
      number: "3",
      title: "Execution + Learning",
      description:
        "Governed capability delivers result. Telemetry feeds back into the improvement loop.",
    },
  ];

  return (
    <section id="how-it-works" className="border-t border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          The Constitutional Path
        </h2>
        <p className="mt-4 text-base text-slate-600">
          Every operation — whether performed by AI or a human expert — follows
          the same governed path. That&apos;s what makes the improvement auditable
          and the governance real.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-lg font-bold text-white">
                {step.number}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/platform"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            Explore the Architecture &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="border-t border-slate-200 bg-slate-900 py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Ready to see what compounding intelligence can do?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400">
          The platform that gets smarter with every operation. Governed by
          design. Built for enterprise.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="https://app.symphainy.io"
            className="rounded-lg bg-teal-600 px-6 py-3 text-base font-medium text-white hover:bg-teal-500 transition-colors"
          >
            Request Access
          </a>
          <Link
            href="/platform"
            className="rounded-lg border border-slate-600 px-6 py-3 text-base font-medium text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
          >
            Read the Architecture
          </Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <span className="text-sm font-medium text-slate-400">
          SymphAIny &copy; {new Date().getFullYear()}
        </span>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="/platform" className="hover:text-slate-300">
            Platform
          </Link>
          <a href="https://app.symphainy.io" className="hover:text-slate-300">
            Sign In
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProofStrip />
        <CategoryStatement />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
