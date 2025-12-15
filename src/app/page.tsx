const features = [
  {
    title: "Adaptive Storytelling",
    description:
      "Prism auto-generates narrative layers, captions, and alt text that evolve with context—perfect for creators building living archives.",
    badge: "Narrative Engine",
    glow: "from-prism-yellow/60 via-white/20 to-prism-pink/40",
  },
  {
    title: "Zero-Lag Delivery",
    description:
      "Edge-computed CDN with encrypted diffusion ensures your gallery streams in milliseconds, even in motion-heavy feeds.",
    badge: "Latency <120ms",
    glow: "from-prism-cyan/70 via-white/10 to-void",
  },
  {
    title: "Granular Access Control",
    description:
      "Biometric gating and AI-redacted previews let you curate who sees what, with audit trails that meet enterprise compliance.",
    badge: "Face ID Sync",
    glow: "from-prism-pink/60 via-prism-yellow/40 to-prism-cyan/50",
  },
];

const timeline = [
  {
    title: "Photon Capture",
    description:
      "Upload RAW or live capture straight from mobile. Prism cleans noise, balances lighting, and preserves grain.",
    accent: "Upload Pipeline",
  },
  {
    title: "Neural Index",
    description:
      "Frames are vector-indexed with multi-modal embeddings for emotion, context, and brand safety.",
    accent: "Intelligence Layer",
  },
  {
    title: "Cinematic Share",
    description:
      "Deliver animated carousels, mixed-media stories, or private reels with precision playback on any device.",
    accent: "Real-Time Sync",
  },
];

const metrics = [
  { label: "Creators", value: "28K", sub: "Active monthly visionaries" },
  { label: "Processing Speed", value: "4.6x", sub: "Faster than legacy clouds" },
  {
    label: "Retention",
    value: "97%",
    sub: "Stay for the magic, not the algorithm",
  },
];

const gallery = [
  {
    tag: "IRIS MODE",
    title: "Cybernetic Portrait Series",
    accent: "bg-gradient-to-br from-prism-pink/70 to-prism-cyan/40",
  },
  {
    tag: "NEON GRID",
    title: "Night Shift Street Chronicle",
    accent: "bg-gradient-to-br from-prism-cyan/60 to-prism-yellow/40",
  },
  {
    tag: "SPECTRAL",
    title: "Holographic Fashion Capsule",
    accent: "bg-gradient-to-br from-void to-prism-pink/50",
  },
];

const badges = ["Encrypted Sharing", "AI Curation", "Creator Analytics"];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-void text-white">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -left-48 top-40 h-96 w-96 rounded-full bg-prism-cyan/20 blur-3xl" />
        <div className="absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-prism-pink/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-prism-yellow/10 blur-[120px]" />
        <div className="absolute inset-0 bg-noise-texture opacity-70 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-24 pt-12 sm:px-10 lg:px-16">
        <header className="flex w-full items-center justify-between gap-6 rounded-2xl border border-glass bg-white/[0.02] px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-prism-yellow/60 bg-gradient-to-br from-white/10 via-prism-yellow/20 to-white/5 text-lg font-semibold tracking-tight">
              P
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">
                Prism
              </p>
              <p className="text-xs text-zinc-500">
                Intelligent AI Photo Sharing
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            {badges.map((item) => (
              <span
                key={item}
                className="tracking-tight transition hover:text-white"
              >
                {item}
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-white/15 px-5 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white md:inline-flex">
              Product Deck
            </button>
            <button className="group relative overflow-hidden rounded-full bg-prism-yellow px-6 py-2 text-sm font-semibold text-black transition hover:shadow-glow">
              <span className="relative z-10 flex items-center gap-2">
                Request Access
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-prism-yellow via-white to-prism-yellow opacity-0 transition duration-300 group-hover:opacity-20" />
            </button>
          </div>
        </header>

        <main className="mt-16 flex flex-1 flex-col gap-24">
          <section className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-8">
              <div className="inline-flex max-w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.4em] text-zinc-400 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-prism-cyan shadow-neon" />
                Quantum-grade sharing
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Share the future of image intelligence with{" "}
                  <span className="bg-gradient-to-r from-prism-yellow via-white to-prism-pink bg-clip-text text-transparent">
                    Prism
                  </span>
                  .
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  A secure, AI-native platform for creative teams who move at
                  light speed. Prism lets you orchestrate cinematic drops,
                  biometric-capable access, and story-driven galleries under one
                  minimalist command center.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button className="group relative flex items-center gap-3 rounded-full border border-prism-yellow/70 bg-prism-yellow px-6 py-3 text-sm font-semibold text-black transition hover:shadow-glow">
                  Launch Console
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black/20 bg-black/10 text-[10px] font-medium">
                    ⌘L
                  </span>
                </button>
                <button className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-white/40 hover:text-white">
                  Watch Live Demo
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-xs tracking-wide text-zinc-500">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-prism-yellow" />
                  AES-512 + post-quantum shields
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-prism-pink" />
                  Face ID mesh with neon trace
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-prism-cyan" />
                  Edge AI co-processors
                </div>
              </div>
            </div>

            <div className="relative flex flex-col gap-6">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-prism-cyan/40" />
              <div className="absolute -bottom-10 left-10 h-24 w-24 rounded-full border border-prism-pink/30" />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md shadow-[0_0_80px_rgba(19,19,19,0.6)]">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>Neural Digest</span>
                  <span>Live</span>
                </div>
                <div className="mt-6 space-y-6">
                  <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-white/5 via-white/[0.03] to-white/0 p-5">
                    <div className="flex items-center justify-between text-[11px] uppercase text-zinc-500">
                      <span>Vision Scan</span>
                      <span className="flex items-center gap-1 text-prism-cyan">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-prism-cyan" />
                        98% fidelity
                      </span>
                    </div>
                    <p className="mt-4 text-lg font-medium leading-snug">
                      “Synthwave Iris” registered. 37 context nodes mapped for
                      collaborators.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                      <p className="text-[11px] uppercase tracking-[0.35em] text-prism-pink">
                        Face ID Mesh
                      </p>
                      <p className="mt-3 text-sm text-zinc-300">
                        Neon biometric tracing activated. Multi-user sync ready.
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full border border-prism-pink/40 bg-gradient-to-br from-prism-pink/30 to-transparent backdrop-blur-sm" />
                        <div className="h-8 w-16 rounded-full border border-white/10" />
                        <div className="h-8 w-8 rounded-full border border-white/10" />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                      <p className="text-[11px] uppercase tracking-[0.35em] text-prism-cyan">
                        AI Pulse
                      </p>
                      <p className="mt-3 text-sm text-zinc-300">
                        Edge nodes recalibrated. Latency trimmed by 42ms.
                      </p>
                      <div className="mt-4 flex items-end gap-2">
                        {[40, 64, 50, 72, 56].map((height, index) => (
                          <span
                            key={index}
                            style={{ height }}
                            className="w-3 rounded-full bg-gradient-to-t from-prism-cyan/10 via-prism-cyan/40 to-white/60"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Built for creators who prototype culture.
              </h2>
              <p className="max-w-xl text-base text-zinc-400">
                Prism fuses AI cognition with human nuance. Every layer of the
                platform is tuned for high-contrast storytelling, rapid
                collaboration, and bulletproof distribution.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition"
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-gradient-to-br ${feature.glow}`}
                    />
                    <div className="relative flex flex-col gap-4">
                      <span className="inline-flex max-w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                        {feature.badge}
                      </span>
                      <h3 className="text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                  Signal Metrics
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-prism-yellow">
                  Live Sync
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-xs text-zinc-500">{metric.sub}</p>
                  </div>
                ))}
              </div>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6">
                <div className="absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-prism-yellow/10 blur-2xl" />
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Signal-to-noise ratio, elevated.
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Prism’s intelligence layer learns your aesthetic, calibrates
                    for brand tone, and surfaces frames that resonate. No more
                    digging, no more duplicates.
                  </p>
                  <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                    <span className="rounded-full border border-white/10 px-4 py-1">
                      Dynamic Collections
                    </span>
                    <span className="rounded-full border border-white/10 px-4 py-1">
                      Predictive Moodboards
                    </span>
                    <span className="rounded-full border border-white/10 px-4 py-1">
                      Audience DNA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                A pipeline tuned for precision.
              </h2>
              <p className="max-w-lg text-base text-zinc-400">
                We engineered Prism to harden your creative flow. From capture to
                share, every stage is orchestrated by the intelligence core—so
                human touch stays intentional.
              </p>
              <div className="space-y-4">
                {timeline.map((item) => (
                  <div
                    key={item.title}
                    className="group relative flex gap-5 rounded-3xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-prism-cyan/30"
                  >
                    <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xs font-medium text-prism-yellow">
                      <span className="uppercase tracking-[0.3em]">
                        {item.accent.split(" ").map((word) => word[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                        {item.accent}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                    <span className="pointer-events-none absolute inset-y-4 right-6 w-px bg-gradient-to-b from-transparent via-prism-cyan/50 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(243,230,143,0.15),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(74,242,234,0.1),_transparent_45%)]" />
              <div className="relative grid gap-6 p-8">
                <div className="flex flex-col gap-3">
                  <span className="w-fit rounded-full border border-white/10 px-4 py-1 text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                    Gallery Core
                  </span>
                  <h3 className="text-2xl font-semibold">
                    Glimpse the Prism collective.
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Modular layouts, depth-mapped overlays, and spatial audio cues
                    create immersive narratives designed for desktop and mobile.
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {gallery.map((item) => (
                    <div
                      key={item.title}
                      className="group relative flex min-h-[180px] flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <div
                        className={`${item.accent} absolute inset-1 rounded-[26px] opacity-0 transition duration-500 group-hover:opacity-100`}
                      />
                      <div className="relative flex flex-col gap-3">
                        <span className="text-[11px] uppercase tracking-[0.35em] text-zinc-400">
                          {item.tag}
                        </span>
                        <p className="text-sm font-medium text-white">
                          {item.title}
                        </p>
                      </div>
                      <div className="relative mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-zinc-400">
                        <span className="h-1 w-6 rounded-full bg-white/20" />
                        View Drop
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/30 p-6">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>Sensory Matrix</span>
                    <span className="flex items-center gap-2 text-prism-yellow">
                      <span className="h-1.5 w-1.5 animate-ping rounded-full bg-prism-yellow" />
                      Synced
                    </span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {["Depth", "Luminance", "Emotion"].map((label) => (
                      <div
                        key={label}
                        className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                      >
                        <span className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                          {label}
                        </span>
                        <div className="mt-auto h-16 rounded-xl border border-white/10 bg-gradient-to-b from-white/10 via-white/0 to-white/0">
                          <div className="h-full w-full rounded-xl bg-gradient-to-t from-prism-pink/30 via-prism-yellow/20 to-prism-cyan/30" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="self-start rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-zinc-300 transition hover:border-white/30 hover:text-white">
                    Explore More Galleries
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Trusted by teams who build with light.
              </h2>
              <p className="max-w-lg text-base text-zinc-400">
                From indie agencies to global studios, Prism anchors the
                narrative infrastructure for teams who demand seamless, secure,
                and sensorial storytelling.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="text-sm text-zinc-400">
                    “Prism translates our visual language into living archives.
                    Every client drop feels cinematic, and our security team is
                    obsessed with the compliance dashboards.”
                  </p>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-white">
                      Viera Shore
                    </p>
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                      Creative Director, Ghostline
                    </p>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                  <p className="text-sm text-zinc-400">
                    “We run immersive product reveals worldwide. Prism&apos;s
                    biometric gating lets us tailor access in seconds—no more
                    permission chaos or asset leaks.”
                  </p>
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-white">
                      Iman Chen
                    </p>
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                      Producer, Phase Zero Labs
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                  Enterprise Console
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-prism-cyan">
                  SOC2 / ISO 27001
                </span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>Access Mesh</span>
                    <span className="flex items-center gap-1 text-prism-yellow">
                      <span className="h-1.5 w-1.5 rounded-full bg-prism-yellow" />
                      Safe
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <p className="text-zinc-300">Face ID Vault</p>
                    <p className="text-zinc-500">Biometric lock</p>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-prism-pink via-prism-yellow to-prism-cyan" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>Signal Watch</span>
                    <span className="text-prism-cyan">Realtime</span>
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-2 text-xs text-zinc-400">
                    {["S1", "S2", "S3", "S4"].map((signal) => (
                      <div
                        key={signal}
                        className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
                      >
                        <span>{signal}</span>
                        <span className="h-12 w-1 rounded-full bg-gradient-to-t from-prism-cyan/10 via-prism-cyan/50 to-white/80" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
                    Collaboration nodes
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-400">
                    {["Art Direction", "Legal", "Client Preview", "Archive"].map(
                      (node) => (
                        <span
                          key={node}
                          className="rounded-full border border-white/10 px-4 py-1"
                        >
                          {node}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
              <button className="w-full rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white">
                Schedule Enterprise Walkthrough
              </button>
            </div>
          </section>
        </main>

        <footer className="mt-24 flex flex-col gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-sm text-zinc-500">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                Prism
              </p>
              <p className="text-base text-white">
                Engineered in the nocturnal labs of District 09.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-zinc-300 transition hover:border-white/30 hover:text-white">
                Privacy Manifesto
              </button>
              <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.35em] text-zinc-300 transition hover:border-white/30 hover:text-white">
                Creator Program
              </button>
              <button className="rounded-full border border-prism-yellow/60 bg-prism-yellow/20 px-5 py-2 text-xs uppercase tracking-[0.35em] text-prism-yellow transition hover:bg-prism-yellow/30">
                Join Beta
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Prism Labs. All light reserved.</p>
            <p>Edge nodes in Tokyo · Berlin · Los Angeles</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
