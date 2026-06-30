import Link from "next/link";

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-teal-700">
          SymphAIny
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/platform" className="text-sm font-medium text-slate-900">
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

function PlatformHero() {
  return (
    <section className="pt-32 pb-16">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-sm font-medium uppercase tracking-wider text-teal-600">
          Platform Architecture
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Capabilities all the way down
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Every operation in SymphAIny is a capability — a governed, composable
          unit of work. Capabilities compose into DAGs. DAGs compose into
          domains. The architecture is recursive, governed, and self-improving.
        </p>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  const layers = [
    {
      name: "Kernel Layer",
      description:
        "ICGAO composition, ConstitutionalRuntime, PolicyStore, WAL. Every execution assembles Intelligence + Capability + Governance + Actor + Outcome.",
      color: "border-teal-200 bg-teal-50/50",
    },
    {
      name: "Publication Layer",
      description:
        "Curator publishes capabilities with tier-gated visibility. CapabilityRegistry tracks all registered capabilities. Published catalog serves the Experience API.",
      color: "border-slate-200 bg-white",
    },
    {
      name: "Experience Layer",
      description:
        "Auth capabilities resolve tier. Section manifests drive navigation. Capability execution routes through the API. Any surface: web, API, MCP, edge.",
      color: "border-slate-200 bg-white",
    },
  ];

  return (
    <section className="border-t border-slate-200 bg-white py-16">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Three Layers, One Governed Pipeline
        </h2>
        <div className="mt-8 space-y-4">
          {layers.map((layer) => (
            <div
              key={layer.name}
              className={`rounded-xl border p-6 ${layer.color}`}
            >
              <h3 className="text-base font-semibold text-slate-900">
                {layer.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {layer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Constitutional Architecture",
      description:
        "Every operation — whether performed by AI or a human expert — follows the same governed path. The 6-stage lifecycle ensures governance is structural, not procedural.",
    },
    {
      title: "DAG Composition",
      description:
        "Capabilities compose into directed acyclic graphs. A composed capability executes identically to a leaf capability — the caller never knows the difference.",
    },
    {
      title: "Human-AI Deliberation",
      description:
        "Neither pure automation nor pure human review scales. The deliberation cycle produces better outcomes than either party alone. Trust is earned, not assumed.",
    },
    {
      title: "Bring Your Own Infrastructure",
      description:
        "Protocol → Abstraction → Adapter architecture. Every infrastructure component is independently swappable. Your auth, your storage, your models. Your rules.",
    },
    {
      title: "Tiered Access",
      description:
        "Five-tier role hierarchy: Guest, Member, Builder, Admin, Owner. The backend is the sole authority on tier. Capabilities are published with minimum tier requirements.",
    },
    {
      title: "Self-Improving Platform",
      description:
        "The intelligence continuum closes the loop: Data → Knowledge → Intelligence → Decisions → Outcomes → Data. The flywheel compounds with every operation.",
    },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-2xl font-bold text-slate-900">
          What the Architecture Delivers
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-slate-900">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofPoint() {
  return (
    <section className="border-t border-slate-200 bg-slate-900 py-16">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-sm font-medium uppercase tracking-wider text-teal-400">
          The Proof Point
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">
          This website was defined as a capability
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          <code className="rounded bg-slate-800 px-2 py-0.5 text-sm text-teal-300">
            symphainy.cie.website_v1
          </code>{" "}
          is a composed capability with four nodes: knowledge acquisition,
          content composition, site generation, and deployment. The platform
          defined how to build its own public website through the same governed
          DAG execution that powers everything else.
        </p>
        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-800 p-6 font-mono text-sm text-slate-300">
          <div className="text-slate-500">{"// symphainy.cie.website_v1 DAG"}</div>
          <div className="mt-2">
            <span className="text-teal-400">acquire</span>
            <span className="text-slate-500"> → </span>
            <span className="text-teal-400">compose</span>
            <span className="text-slate-500"> → </span>
            <span className="text-teal-400">generate</span>
            <span className="text-slate-500"> → </span>
            <span className="text-teal-400">deploy</span>
            <span className="text-yellow-400"> [requires_review]</span>
          </div>
          <div className="mt-4 text-slate-500">
            {"// Result: www.symphainy.io deployed to Vercel"}
          </div>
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
          <Link href="/" className="hover:text-slate-300">
            Home
          </Link>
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

export default function PlatformPage() {
  return (
    <>
      <Nav />
      <main>
        <PlatformHero />
        <ArchitectureSection />
        <CapabilitiesSection />
        <ProofPoint />
      </main>
      <Footer />
    </>
  );
}
