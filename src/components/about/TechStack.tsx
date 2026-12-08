import Image from "next/image";
import { siClaude } from "simple-icons";
import { Reveal } from "@/components/motion/Reveal";

/**
 * About → "Tech Stack": app logos in 20px-rounded squares, in one row (wraps on narrow screens).
 * Hover or keyboard focus shows the app name in a label above the tile.
 * Logos: the official app icons in /public/icons/tech (supplied); Claude uses its official mark
 * from simple-icons on its brand colour.
 */

type Tool = { name: string; img?: string; bg?: string };

const TOOLS: Tool[] = [
  { name: "Adobe Illustrator", img: "/icons/tech/illustrator.png" },
  { name: "Adobe Photoshop", img: "/icons/tech/photoshop.png" },
  { name: "Adobe Neo", img: "/icons/tech/neo.png" },
  { name: "Adobe InDesign", img: "/icons/tech/indesign.png" },
  { name: "Cinema 4D", img: "/icons/tech/cinema4d.webp" },
  { name: "Spline", img: "/icons/tech/spline.png" },
  { name: "Figma", img: "/icons/tech/figma.png" },
  { name: "VS Code", img: "/icons/tech/vscode.png" },
  { name: "GitHub", img: "/icons/tech/github.png" },
  { name: "Claude", bg: `#${siClaude.hex}` },
];

function Mark({ tool }: { tool: Tool }) {
  if (tool.img) {
    return <Image src={tool.img} alt="" width={128} height={128} sizes="64px" className="size-full object-cover" />;
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[52%]" fill="white" aria-hidden>
      <path d={siClaude.path} />
    </svg>
  );
}

export function TechStack() {
  return (
    <div id="tools" className="flex w-full scroll-mt-5 flex-col items-start gap-[35px]">
      <h6 className="text-h6">Tech Stack</h6>
      <Reveal className="w-full">
        <ul className="flex w-full flex-wrap items-center gap-3 desktop:gap-4">
          {TOOLS.map((tool) => (
            <li
              key={tool.name}
              tabIndex={0}
              className="group relative outline-none focus-visible:rounded-[20px] focus-visible:ring-2 focus-visible:ring-dark-blue/70 focus-visible:ring-offset-2"
            >
              <span className="sr-only">{tool.name}</span>
              <div
                className="flex size-14 items-center justify-center overflow-hidden rounded-[20px] bg-white ring-1 ring-inset ring-black/5 transition-transform duration-200 ease-framer group-hover:-translate-y-0.5 motion-reduce:transition-none tablet:size-16"
                style={tool.bg ? { background: tool.bg } : undefined}
              >
                <Mark tool={tool} />
              </div>
              {/* Label: appears above the tile on hover / focus (nav label styling) */}
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[20px] bg-[#E7EEF6] px-3 py-1.5 text-[14px] font-medium leading-none tracking-[-0.01em] text-dark-blue-gray opacity-0 transition-[opacity,translate] duration-200 ease-framer group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                {tool.name}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
