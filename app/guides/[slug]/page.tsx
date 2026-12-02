import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APP_STORE_URL, GUIDES, SITE_URL } from "@/lib/site";
import { GUIDE_CONTENT } from "@/lib/guides-content";
import ReadingProgress from "@/components/ReadingProgress";
import AppleMark from "@/components/AppleMark";
import SiteHeader from "@/components/SiteHeader";
import WaterRemovalWizard from "@/components/WaterRemovalWizard";

const GUIDE_UPDATED = "2026-12-02";

// Topical clusters — winner hub links to satellites, satellites link back to hub.
// GSC Nov 2026: AirPods-water cluster = ~67% of impressions. Washing-machine = hub.
const RELATED_MAP: Record<string, string[]> = {
  "can-airpods-survive-washing-machine": [
    "how-to-get-water-out-of-airpods",
    "airpods-one-side-quiet-after-water",
    "airpods-crackling-static-after-water",
  ],
  "how-to-get-water-out-of-airpods": [
    "can-airpods-survive-washing-machine",
    "3-ways-to-get-water-out-of-airpods",
    "airpods-one-side-quiet-after-water",
  ],
  "3-ways-to-get-water-out-of-airpods": [
    "how-to-get-water-out-of-airpods",
    "can-airpods-survive-washing-machine",
    "airpods-one-side-quiet-after-water",
  ],
  "airpods-one-side-quiet-after-water": [
    "how-to-get-water-out-of-airpods",
    "can-airpods-survive-washing-machine",
    "airpods-crackling-static-after-water",
  ],
  "airpods-crackling-static-after-water": [
    "how-to-get-water-out-of-airpods",
    "airpods-one-side-quiet-after-water",
    "can-airpods-survive-washing-machine",
  ],
  "washed-airpods-still-muffled": [
    "can-airpods-survive-washing-machine",
    "how-to-get-water-out-of-airpods",
    "airpods-one-side-quiet-after-water",
  ],
  "does-applecare-cover-washed-airpods": [
    "can-airpods-survive-washing-machine",
    "how-to-get-water-out-of-airpods",
    "dropped-iphone-in-water-speaker-muffled",
  ],
  "airpods-through-dryer-vs-washer": [
    "can-airpods-survive-washing-machine",
    "how-to-get-water-out-of-airpods",
    "airpods-crackling-static-after-water",
  ],
  "liquid-detected-iphone": [
    "dropped-iphone-in-water-speaker-muffled",
    "how-to-get-water-out-of-iphone-speaker",
    "water-eject-not-working",
  ],
  "dropped-iphone-in-water-speaker-muffled": [
    "how-to-get-water-out-of-iphone-speaker",
    "liquid-detected-iphone",
    "water-eject-not-working",
  ],
  "how-to-get-water-out-of-iphone-speaker": [
    "dropped-iphone-in-water-speaker-muffled",
    "liquid-detected-iphone",
    "water-eject-not-working",
  ],
  "water-eject-not-working": [
    "water-eject-shortcut-vs-app",
    "how-to-create-water-eject-shortcut",
    "how-to-get-water-out-of-iphone-speaker",
  ],
  "iphone-earpiece-low-volume": [
    "how-to-clean-iphone-speaker-dust",
    "how-to-get-water-out-of-iphone-speaker",
    "decibel-meter-speaker-test",
  ],
};

// Inline interactive tool embeds — turns impressions into tool uses.
// device must be "iphone" | "airpods" for WaterRemovalWizard initialDevice.
const WIZARD_MAP: Record<string, { device: "iphone" | "airpods"; kicker: string; blurb: string }> = {
  "can-airpods-survive-washing-machine": {
    device: "airpods",
    kicker: "Washed them? Run the rescue right here",
    blurb:
      "Don't wait for them to dry on their own — washed buds need fine-speaker ejection + overnight drying. Pre-set to AirPods Heavy wash. Run it now, wipe, then dry outside the case.",
  },
  "how-to-get-water-out-of-airpods": {
    device: "airpods",
    kicker: "Run the AirPods eject right here",
    blurb:
      "Connected your buds? Run the fine-speaker program below without leaving this page. Wipe the mesh between cycles.",
  },
  "airpods-one-side-quiet-after-water": {
    device: "airpods",
    kicker: "Even them out — run it on the quiet bud",
    blurb:
      "Wear only the quiet bud for focused cycles, then compare with a stereo test. Pre-set to AirPods — pick Muffled sound.",
  },
  "airpods-crackling-static-after-water": {
    device: "airpods",
    kicker: "Calm the crackle — run it right here",
    blurb:
      "Turn ANC off first, then run AirPods cycles below. If crackle fades mid-run, that's the mesh clearing.",
  },
  "liquid-detected-iphone": {
    device: "iphone",
    kicker: "While the port dries — check the speakers",
    blurb:
      "No tone dries a charging port — use airflow + wireless charging for that. But the same splash likely hit your speaker mesh. Run the iPhone check below to verify speakers survived.",
  },
  "dropped-iphone-in-water-speaker-muffled": {
    device: "iphone",
    kicker: "Dunked it? Run the eject right here",
    blurb:
      "Speaker-down, max volume, 2–3 cycles with wipes between. Pre-set to iPhone Heavy exposure — start now.",
  },
  "how-to-get-water-out-of-iphone-speaker": {
    device: "iphone",
    kicker: "Run the 60-second fix right here",
    blurb:
      "Max volume, speaker-down on a cloth. Pre-set to iPhone — hit start and watch for droplets.",
  },
};

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const g = GUIDE_CONTENT[params.slug];
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    keywords: [g.keyword, "water eject", "waterdrop app", "iphone speaker cleaner"],
    authors: [{ name: "Zion Studios LLC" }],
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/guides/${g.slug}`,
      title: g.title,
      description: g.description,
      publishedTime: "2026-09-09T00:00:00.000Z",
      modifiedTime: `${GUIDE_UPDATED}T00:00:00.000Z`,
      authors: ["Zion Studios LLC"],
      images: [{ url: "/assets/screenshot-1.png", width: 392, height: 696, alt: g.title }],
    },
  };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = GUIDE_CONTENT[params.slug];
  if (!g) notFound();

  const bySlug = new Map(GUIDES.map((x) => [x.slug, x]));
  const wanted = RELATED_MAP[g.slug] ?? [];
  const related =
    wanted
      .map((s) => bySlug.get(s))
      .filter((x): x is (typeof GUIDES)[number] => Boolean(x))
      .slice(0, 3)
      .concat(GUIDES.filter((x) => x.slug !== g.slug && !wanted.includes(x.slug)).slice(0, 3))
      .slice(0, 3);
  const wizard = WIZARD_MAP[g.slug];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: g.title,
    description: g.description,
    totalTime: `PT${g.readMinutes}M`,
    step: g.steps.map((s) => ({ "@type": "HowToStep", name: s.title, text: s.detail })),
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: [`${SITE_URL}/assets/screenshot-1.png`],
    author: { "@type": "Organization", name: "Zion Studios LLC" },
    publisher: { "@type": "Organization", name: "Zion Studios LLC" },
    datePublished: "2026-09-09",
    dateModified: GUIDE_UPDATED,
    mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: g.shortTitle, item: `${SITE_URL}/guides/${g.slug}` },
    ],
  };

  return (
    <main className="min-h-screen">
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <SiteHeader
        links={[
          { href: "/guides", label: "Blog" },
          { href: "/tools/water-eject-sound", label: "Free tones" },
          { href: "/guides/how-to-get-water-out-of-airpods", label: "AirPods fix" },
          { href: "/guides/how-to-get-water-out-of-iphone-speaker", label: "iPhone fix" },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 pb-20 pt-10">
        <nav className="text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-300">Home</Link> <span className="mx-1">/</span>
          <Link href="/guides" className="hover:text-cyan-300">Blog</Link> <span className="mx-1">/</span>
          <span className="text-slate-200">{g.shortTitle}</span>
        </nav>
        <p className="mt-4 text-xs text-slate-500">
          By <span className="font-semibold text-slate-300">Zion Studios LLC</span> · Updated{" "}
          <time dateTime={GUIDE_UPDATED}>
            {new Date(`${GUIDE_UPDATED}T00:00:00`).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>{" "}
          · {g.readMinutes} min read
        </p>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
          {g.emoji} Guide · {g.readMinutes} min read
        </p>
        <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight md:text-5xl">{g.title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">{g.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <Image src="/assets/icon.jpg" alt="WaterDrop icon" width={48} height={48} className="rounded-2xl" />
          <p className="flex-1 text-sm leading-6 text-slate-300">
            <strong className="text-white">TL;DR:</strong> {g.intro[0]}
          </p>
          <a href={APP_STORE_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black hover:-translate-y-0.5">
            <AppleMark size={18} /> Get the app
          </a>
        </div>

        <div className="prose-dark mt-6">
          {g.intro.slice(1).map((p, i) => <p key={i}>{p}</p>)}

          <h2>Step-by-step: {g.shortTitle.toLowerCase()} fix</h2>
          <ol>
            {g.steps.map((s) => (
              <li key={s.title}><strong>{s.title}:</strong> {s.detail}</li>
            ))}
          </ol>

          {wizard && g.slug !== "3-ways-to-get-water-out-of-airpods" && g.slug !== "how-to-create-water-eject-shortcut" && (
            <div className="not-prose mt-8">
              <div className="rounded-3xl border border-cyan-400/30 bg-cyan-400/[0.04] p-4 sm:p-6">
                <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                  {wizard.kicker}
                </p>
                <p className="mx-auto mt-1 max-w-md text-center text-[13px] leading-6 text-slate-400">
                  {wizard.blurb}
                </p>
                <div className="mt-4">
                  <WaterRemovalWizard initialDevice={wizard.device} />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Prefer manual tones?{" "}
                  <Link href="/tools/water-eject-sound" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                    Open the free tone player →
                  </Link>
                </p>
              </div>
            </div>
          )}

          {g.slug === "3-ways-to-get-water-out-of-airpods" && (
            <div className="not-prose mt-8">
              <div className="rounded-3xl border border-cyan-400/30 bg-cyan-400/[0.04] p-4 sm:p-6">
                <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Try it right here — Way 2
                </p>
                <p className="mx-auto mt-1 max-w-md text-center text-[13px] leading-6 text-slate-400">
                  AirPods already wiped down? Run the eject program below without leaving this post.
                  It&apos;s pre-set to AirPods — just pick what happened and hit start.
                </p>
                <div className="mt-4">
                  <WaterRemovalWizard initialDevice="airpods" />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Prefer manual tones?{" "}
                  <Link href="/tools/water-eject-sound" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                    Open the free tone player →
                  </Link>
                </p>
              </div>
            </div>
          )}

          {g.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ))}

          <h2>How to do it in WaterDrop (1 tap)</h2>
          <ol>
            {g.waterdrop.map((s) => (
              <li key={s.title}><strong>{s.title}:</strong> {s.detail}</li>
            ))}
          </ol>

          <h2>Pro tips</h2>
          <ul>
            {g.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>

          {g.slug === "how-to-create-water-eject-shortcut" && (
            <div className="not-prose mt-8">
              <div className="rounded-3xl border border-cyan-400/30 bg-cyan-400/[0.04] p-4 sm:p-6">
                <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Skip the setup — run it right here
                </p>
                <p className="mx-auto mt-1 max-w-md text-center text-[13px] leading-6 text-slate-400">
                  No shortcut maintenance, no iOS breakage. Pick your device and run the full guided
                  water-clearance program below — same physics, zero setup.
                </p>
                <div className="mt-4">
                  <WaterRemovalWizard initialDevice="iphone" />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  And for stubborn water, the free app adds alternating frequencies + haptic vibration.{" "}
                  <Link href="/tools/water-eject-sound" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                    Or open the free tone player →
                  </Link>
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/tools/remove-water" className="group rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.06] p-5 transition hover:border-cyan-400/60">
            <div className="text-2xl">🌊</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Guided water removal — pick device + issue</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Tailored eject program. Start here.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Remove water →</p>
          </Link>
          <Link href="/tools/water-eject-sound" className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
            <div className="text-2xl">🔊</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Free water-eject tones</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">165Hz, 300Hz or alternating. No download.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Play tones →</p>
          </Link>
          <Link href="/tools/speaker-test" className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
            <div className="text-2xl">🎧</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Free speaker test</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Left/right, bass &amp; frequency check.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Test speaker →</p>
          </Link>
          <Link href="/tools/tone-generator" className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
            <div className="text-2xl">🎛️</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Free tone generator</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Play any frequency 20Hz–20kHz.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Generate tones →</p>
          </Link>
          <Link href="/tools/mic-test" className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
            <div className="text-2xl">🎤</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Free mic test</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Live level, verdict + playback.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Test mic →</p>
          </Link>
          <Link href="/tools/decibel-meter" className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
            <div className="text-2xl">📊</div>
            <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-cyan-200">Free decibel meter</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Before/after proof in dB.</p>
            <p className="mt-2 text-xs font-semibold text-cyan-300">Measure loudness →</p>
          </Link>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-abyss to-deep p-8 text-center shadow-glow">
          <Image src="/assets/icon.jpg" alt="WaterDrop app icon" width={72} height={72} className="mx-auto rounded-3xl" />
          <h2 className="!mb-2 !mt-4 text-2xl font-black text-white">Fix it now — free download</h2>
          <p className="mx-auto max-w-md text-sm leading-6 text-slate-300">
            Water eject + dust cleaning + AirPods &amp; earpiece modes + free dB meter and 15+ tests. 4.3★ rated.
          </p>
          <a href={APP_STORE_URL} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-bold text-black hover:-translate-y-0.5">
            <AppleMark size={22} /> Download on the App Store
          </a>
          <p className="mt-3 text-xs text-slate-500">Free · iOS 15.1+ · No data collected</p>
        </div>

        <h2 className="mb-4 mt-12 text-2xl font-extrabold text-white">Frequently asked questions</h2>
        <div className="space-y-3">
          {g.faqs.map((f) => (
            <details key={f.q} className="glass rounded-2xl px-5 py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-white">
                {f.q}<span className="faq-chevron text-cyan-300">▾</span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>

        <h2 className="mb-4 mt-12 text-2xl font-extrabold text-white">Related guides</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/guides/${r.slug}`} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-400/50">
              <div className="text-2xl">{r.emoji}</div>
              <p className="mt-2 text-sm font-bold leading-snug text-white">{r.title}</p>
              <p className="mt-2 text-xs font-semibold text-cyan-300">Read →</p>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-center">
          <Link href="/" className="text-sm font-semibold text-slate-400 underline underline-offset-4 hover:text-cyan-300">
            ← Back to WaterDrop home
          </Link>
        </p>
      </article>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Zion Studios LLC · <Link href="/" className="hover:text-cyan-300">WaterDrop</Link> · Support: zionstudiosapps@gmail.com
      </footer>
    </main>
  );
}
