/**
 * Reusable case-study content blocks. Each block mirrors a recurring Framer frame pattern
 * documented in docs/pages/{transit,transit_s,pinch,lyft,lyft_s}.md.
 *
 * Conventions:
 *  - Media cards: Light blue fill, radius 20, padding 10, "ice-glow" shadow (Framer SH-card).
 *  - Inner images/videos: radius 16, optional 0.5px Grid BG border.
 *  - Text blocks: h6 (Heading 6) + p (Body), padding 0 10px, gap 5.
 *  - Body text color: darker grey unless noted. Pass strings verbatim from the docs.
 */
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/assets";
import { Reveal } from "@/components/motion/Reveal";
import { Tabs } from "./Tabs";

/* ---------------------------------------------------------------- text ---- */

/** Intro statement at the top of the main card (`overview`). */
export function Lead({ id = "overview", children }: { id?: string; children: ReactNode }) {
  return (
    <div id={id} className="flex w-full scroll-mt-5 flex-col gap-[5px]">
      <p className="text-h6">{children}</p>
    </div>
  );
}

/** h6 + body paragraph(s). `accent` colors the heading Dark blue (result highlights). */
export function TextBlock({
  heading,
  children,
  accent = false,
  padded = true,
}: {
  heading?: ReactNode;
  children?: ReactNode;
  accent?: boolean;
  padded?: boolean;
}) {
  return (
    <Reveal className={`flex w-full flex-col justify-center gap-[5px] ${padded ? "px-2.5" : ""}`}>
      {heading ? <h3 className={`text-h6 ${accent ? "!text-dark-blue" : ""}`}>{heading}</h3> : null}
      {children}
    </Reveal>
  );
}

/** Body paragraph. Use `tone="black"` for values in meta tables. */
export function P({ children, tone = "default", className = "" }: { children: ReactNode; tone?: "default" | "black" | "dark-grey"; className?: string }) {
  const color = tone === "black" ? "!text-black" : tone === "dark-grey" ? "!text-darker-grey" : "";
  return <p className={`text-body ${color} ${className}`}>{children}</p>;
}

/** Bulleted list in Body style. */
export function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`text-body flex flex-col gap-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}>
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </Tag>
  );
}

/** Indented quote / testimonial (Body, left Dark blue rule). */
export function Quote({ children, cite }: { children: ReactNode; cite?: ReactNode }) {
  return (
    <blockquote className="flex flex-col gap-1 border-l-2 border-dark-blue pl-2.5">
      <p className="text-body italic">{children}</p>
      {cite ? <cite className="text-body-small not-italic !text-dark-grey">{cite}</cite> : null}
    </blockquote>
  );
}

/* --------------------------------------------------------------- media ---- */

type ImgProps = {
  /** Framer asset id (docs/assets.json) */
  src: string;
  alt?: string;
  /** Fixed height in px (Framer "height: 300px"). Default: natural aspect ratio. */
  height?: number;
  /** Phone-only height (Framer often uses 36vh on phone). */
  phoneHeight?: string;
  border?: boolean;
  radius?: number;
  objectPosition?: string;
  className?: string;
};

export function Img({ src, alt = "", height, phoneHeight, border = false, radius = 16, objectPosition, className = "" }: ImgProps) {
  const a = asset(src);
  const fixed = height !== undefined;
  return (
    <div
      className={`relative w-full overflow-hidden ${border ? "border-[0.5px] border-grid-bg" : ""} ${className}`}
      style={{
        borderRadius: radius,
        height: fixed ? height : undefined,
        ...(phoneHeight ? ({ "--ph": phoneHeight } as CSSProperties) : {}),
      }}
      data-phone-height={phoneHeight ? "" : undefined}
    >
      {fixed ? (
        <Image
          src={a.src}
          alt={alt}
          fill
          sizes="(width >= 1200px) 800px, 100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      ) : (
        <Image
          src={a.src}
          alt={alt}
          width={a.width ?? 1600}
          height={a.height ?? 900}
          sizes="(width >= 1200px) 800px, 100vw"
          className="h-auto w-full"
        />
      )}
    </div>
  );
}

/** Framer `Video` component: autoplay, muted, loop, inline, no controls (unless `controls`). */
export function Video({
  src,
  radius = 16,
  controls = false,
  startTime,
  className = "",
}: {
  src: string;
  radius?: number;
  controls?: boolean;
  /** Seconds to start from (Framer startTime) */
  startTime?: number;
  className?: string;
}) {
  const a = asset(src);
  return (
    <video
      src={startTime ? `${a.src}#t=${startTime}` : a.src}
      autoPlay
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
      className={`h-auto w-full bg-transparent ${className}`}
      style={{ borderRadius: radius }}
    />
  );
}

/** Light-blue media card (Framer `image` wrapper). No shadow (case-study content is flat). */
export function MediaCard({
  children,
  caption,
  className = "",
}: {
  children: ReactNode;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={`flex w-full flex-col items-center justify-center gap-[5px] rounded-card bg-light-blue p-2.5 ${className}`}
    >
      {children}
      {caption ? (
        <p className="w-full px-1 text-[0.9rem] leading-[1.4em] text-[rgb(86,95,115)]">{caption}</p>
      ) : null}
    </Reveal>
  );
}

/** Row of equal-height cards with an image (fixed height) + caption. Stacks on tablet/phone. */
export function ImageCards({
  items,
  imageHeight = 200,
}: {
  items: { src: string; caption: ReactNode }[];
  imageHeight?: number;
}) {
  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-2.5 desktop:flex-row">
      {items.map((it) => (
        <Reveal key={it.src} className="flex flex-1 flex-col items-start gap-[5px] rounded-card bg-light-blue p-2.5">
          <Img src={it.src} height={imageHeight} radius={15} />
          <P>{it.caption}</P>
        </Reveal>
      ))}
    </div>
  );
}

/** Tabbed image gallery (Framer SmoothTabs code component) inside a media card. */
export function TabGallery({ tabs }: { tabs: { label: string; src: string }[] }) {
  return (
    <MediaCard className="!items-stretch">
      <Tabs tabs={tabs.map((t) => ({ label: t.label, content: <Img src={t.src} border radius={16} /> }))} />
    </MediaCard>
  );
}

/* -------------------------------------------------------------- tables ---- */

/** Project meta row (ROLE / DISCIPLINES / TOOLS / TIMELINE). Stacks on tablet/phone. */
export function MetaTable({ columns }: { columns: { label: string; values: string[] }[] }) {
  return (
    <div className="flex w-full flex-col items-start gap-[29px] tablet:gap-[39px] desktop:flex-row">
      {columns.map((c) => (
        <div key={c.label} className="flex flex-1 flex-col justify-center gap-[5px]">
          <P tone="dark-grey">{c.label}</P>
          <div className="flex flex-col">
            {c.values.map((v) => (
              <P key={v} tone="black">
                {v}
              </P>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Columns with a Dark-blue left-rule h5 header and body lines (research plan). */
export function RuleColumns({ columns }: { columns: { title: string; lines: ReactNode[] }[] }) {
  return (
    <div className="flex w-full flex-col items-start gap-[30px] p-2.5 desktop:flex-row">
      {columns.map((c) => (
        <div key={c.title} className="flex flex-1 flex-col justify-center gap-[15px]">
          <div className="border-l-2 border-dark-blue pl-2.5">
            <h4 className="text-h5 !text-black">{c.title}</h4>
          </div>
          {c.lines.map((l, i) => (
            <P key={i}>{l}</P>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Large numeral for ordered items ("1.", "2.", …), matching the Pinch case study's numbered
 * cards: Heading 2 style (Bricolage Grotesque 400, black, ls -0.06em; 2.24/2.8/3.5rem), set
 * above the item's text. Pass `label` when the number stands in for visible text
 * (e.g. "Question 1") so screen readers announce it.
 */
export function Numeral({ n, label }: { n: number; label?: string }) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      className="text-h2 block leading-none"
    >
      {n}.
    </span>
  );
}

/**
 * Research plan: a framing insight plus the questions and methods that follow from it.
 * Desktop (≥1200): insight card full width, then questions | methods side by side (3fr / 2fr).
 * Tablet & phone: the three cards stack. Questions use large Bricolage numerals ("1."), methods a bulleted list.
 * Card style: light Blue-gray tint, 0.5px Grid BG border, radius 20; plain h5 headers.
 */
export function ResearchPlan({
  insight,
  questions,
  methods,
  titles = { insight: "User insight", questions: "Research questions", methods: "UX Methods" },
}: {
  insight: ReactNode;
  questions: ReactNode[];
  methods: ReactNode[];
  titles?: { insight: string; questions: string; methods: string };
}) {
  const card = "flex flex-col gap-4 rounded-card border-[0.5px] border-grid-bg bg-blue-gray/40 p-5";
  const head = (t: string) => <h4 className="text-h5 !text-black">{t}</h4>;
  return (
    <Reveal className="grid w-full grid-cols-1 gap-2.5 desktop:grid-cols-[3fr_2fr]">
      <div className={`${card} desktop:col-span-2`}>
        {head(titles.insight)}
        <p className="text-body !text-black desktop:max-w-[60ch]">{insight}</p>
      </div>

      <div className={card}>
        {head(titles.questions)}
        <ol className="flex flex-col gap-5">
          {questions.map((q, i) => (
            <li key={i} className="flex flex-col items-start gap-2">
              <Numeral n={i + 1} />
              <p className="text-body">{q}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className={card}>
        {head(titles.methods)}
        <ul className="flex flex-col gap-3">
          {methods.map((m, i) => (
            <li key={i} className="flex items-start gap-3">
              <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-dark-blue" />
              <p className="text-body">{m}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/**
 * Data table (interview table). `widths` are relative column widths, e.g. [1, 1.5, 2].
 * Desktop (≥1200): a real <table> in a tinted card — Blue-gray header row, hairline row dividers,
 * first column in black as the row anchor.
 * Tablet & phone: the columns are too narrow to read, so each row becomes its own card:
 * the first column is the card title, remaining columns follow with their header as a small label.
 */
export function DataTable({ head, rows, widths }: { head: string[]; rows: ReactNode[][]; widths?: number[] }) {
  const total = head.reduce((s, _, i) => s + (widths?.[i] ?? 1), 0);
  const pct = (i: number) => `${(((widths?.[i] ?? 1) / total) * 100).toFixed(2)}%`;
  const card = "rounded-card border-[0.5px] border-grid-bg bg-blue-gray/40";

  return (
    <Reveal className="w-full">
      {/* Desktop: table */}
      <div className={`hidden overflow-hidden desktop:block ${card}`}>
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            {head.map((h, i) => (
              <col key={h} style={{ width: pct(i) }} />
            ))}
          </colgroup>
          <thead className="bg-blue-gray">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="text-h5 px-5 py-3 align-bottom font-normal !text-black">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-t-[0.5px] border-grid-bg">
                {r.map((cell, i) => (
                  <td key={i} className={`text-body px-5 py-4 align-top ${i === 0 ? "!text-black" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tablet & phone: one card per row */}
      <ol className="flex flex-col gap-2.5 desktop:hidden">
        {rows.map((r, ri) => (
          <li key={ri} className={`flex flex-col gap-4 p-5 ${card}`}>
            <div className="flex flex-col items-start gap-2">
              <Numeral n={ri + 1} label={`${head[0]} ${ri + 1}`} />
              <p className="text-body font-medium !text-black">{r[0]}</p>
            </div>
            <dl className="flex flex-col gap-3 border-t-[0.5px] border-grid-bg pt-4">
              {r.slice(1).map((cell, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <dt className="text-[0.75rem] uppercase leading-[1.4em] tracking-[0.06em] text-dark-grey">{head[i + 1]}</dt>
                  <dd className="text-body">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/* ------------------------------------------------------------- callouts ---- */

/** Pair of insight cards (e.g. FINDINGS / HOW MIGHT WE). Second card is Blue-gray. */
export function CalloutPair({ items }: { items: { label: string; text: ReactNode }[] }) {
  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-2.5 desktop:flex-row">
      {items.map((it, i) => (
        <Reveal
          key={it.label}
          className={`flex flex-1 gap-5 rounded-card border-[0.5px] border-grid-bg px-5 pb-[30px] pt-5 ${
            i === 0 ? "bg-light-blue" : "bg-blue-gray"
          }`}
        >
          <div className="flex flex-col gap-[5px] px-2.5">
            <P>{it.label}</P>
            <P>{it.text}</P>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Dark stat panel (Dark blue-gray, radius 20). Numbers in Heading 2 Light blue. */
export function StatPanel({ groups }: { groups: { label: string; stats: { value: string; text: ReactNode }[] }[] }) {
  return (
    <Reveal className="flex w-full flex-col items-start gap-5 rounded-card bg-dark-blue-gray py-10 pl-5 pr-10">
      {groups.map((g) => (
        <div key={g.label} className="flex w-full flex-col gap-2.5">
          <h4 className="text-h5 !text-[rgb(201,228,246)]">{g.label}</h4>
          <div className="flex flex-col gap-5 tablet:flex-row tablet:items-center">
            {g.stats.map((s) => (
              <div key={s.value} className="flex items-center gap-2.5">
                <span className="text-h2 !text-light-blue">{s.value}</span>
                <span className="text-body !text-blue-gray">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </Reveal>
  );
}

/** Outbound link button (e.g. "View prototype"). */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-body link-2 inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
    >
      {children}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/arrow.svg" alt="" width={14} height={16} />
    </a>
  );
}
