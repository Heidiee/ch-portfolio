/**
 * Hand-drawn nav icons (Figma: "Components — nav explorations" → Icons, node 1090:262), matching the
 * site's built-in sketch icons: a wobbly closed outline whose ends overshoot, plus accent details.
 *
 *  Outline style (default / hover):
 *    outline stroke = currentColor (follows the item state), body filled Light blue #F7FCFF,
 *    accents Dark blue #1C6BA0
 *  Fill style (selected / pressed):
 *    body filled Dark blue-gray #22262F, stroke = currentColor,
 *    accents knocked out in #F0F5F9 (Works keeps its Dark blue tile)
 *
 * Both styles are rendered; the item's state picks one with CSS, so pressing any tab shows the
 * filled icon instantly, exactly like Figma's Pressed variant.
 */
export type NavIconName = "home" | "works" | "about" | "sandbox" | "sidebar";

type Icon = {
  outline: string[];
  accent?: string[];
  dots?: [number, number][];
  /** Accent keeps Dark blue (and gets filled) in the Fill style instead of being knocked out. */
  accentStaysBlue?: boolean;
};

const ICONS: Record<NavIconName, Icon> = {
  home: {
    outline: [
      "M11.2 3.6C8.6 5.4 5.6 8 3.9 10.1C3.5 13.4 3.6 18.1 4.5 19.6C7.6 20.5 16.6 20.5 19.4 19.5C20.4 17.3 20.4 12.9 20.1 10.1C17.9 7.8 14.7 5.1 12.6 3.3C11.7 2.8 10.5 3.6 9.8 4.5",
    ],
    accent: ["M9.9 19.8C9.7 17.5 9.9 15.1 12 15C14 14.9 14.3 17.3 14.1 19.8"],
  },
  works: {
    outline: [
      "M4.3 3.15C6.2 2.85 9.8 3.05 10.2 4.1C10.55 6 10.35 9.6 9.4 10.25C7.3 10.55 3.5 10.35 3.1 9.2C2.8 7.1 2.9 4.6 5.2 2.95",
      "M14.8 3.35C16.7 3.05 20.3 3.25 20.7 4.3C21.05 6.2 20.85 9.8 19.9 10.45C17.8 10.75 14 10.55 13.6 9.4C13.3 7.3 13.4 4.8 15.7 3.15",
      "M4.5 13.65C6.4 13.35 10 13.55 10.4 14.6C10.75 16.5 10.55 20.1 9.6 20.75C7.5 21.05 3.7 20.85 3.3 19.7C3 17.6 3.1 15.1 5.4 13.45",
    ],
    accent: [
      "M14.8 13.75C16.7 13.45 20.3 13.65 20.7 14.7C21.05 16.6 20.85 20.2 19.9 20.85C17.8 21.15 14 20.95 13.6 19.8C13.3 17.7 13.4 15.2 15.7 13.55",
    ],
    accentStaysBlue: true,
  },
  about: {
    outline: [
      "M12.3 3.1C14.4 3 15.9 4.6 15.8 6.9C15.7 9.3 14.1 10.6 12 10.6C9.8 10.6 8.3 9.1 8.3 6.8C8.3 4.6 9.7 3.2 11.4 3.2",
      "M5.6 20.6C4.4 20.3 4.1 19.2 4.4 17.6C5.1 14.6 8.2 13 12 13C15.9 12.9 19 14.7 19.6 17.6C19.9 19.3 19.5 20.3 18.3 20.5C15.1 21 9.4 21 6.4 20.6",
    ],
  },
  sidebar: {
    outline: [
      "M5 4.6C9 4.2 16.5 4.3 19.4 4.7C20.6 4.9 21 5.6 21.1 7C21.3 10 21.2 15.2 20.9 17.6C20.7 19 20 19.4 18.6 19.5C14.5 19.8 8.6 19.8 5.3 19.4C3.9 19.2 3.3 18.6 3.1 17.2C2.8 14.3 2.8 9.6 3.1 6.8C3.3 5.4 4 4.7 6 4.5",
    ],
    accent: ["M9.3 5.2C9.1 9.4 9.1 14.6 9.4 18.9"],
  },
  sandbox: {
    outline: [
      "M12.4 3.1C6.9 2.8 3.1 6.7 3.1 11.9C3.1 17.2 6.9 21 11.6 21C13.9 21 15.1 19.8 14.3 18C13.7 16.6 14.3 15 16 15C17.4 15 18.1 15.8 19.3 15C20.6 14.2 21 12.6 21 11C21 6.6 17.4 3.3 11.6 3.2",
    ],
    dots: [
      [8.3, 8.2],
      [12.6, 6.6],
      [16.4, 9],
      [7.4, 13.4],
    ],
  },
};

const BLUE = "#1C6BA0";
const LIGHT_BLUE = "#F7FCFF";
const INK = "#22262F";
const KNOCKOUT = "#F0F5F9";
const STROKE = 1.8;
const line = { strokeWidth: STROKE, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Glyph({ icon, filled }: { icon: Icon; filled: boolean }) {
  const accent = filled && !icon.accentStaysBlue ? KNOCKOUT : BLUE;
  return (
    <>
      {icon.outline.map((d, i) => (
        <path key={`o${i}`} d={d} stroke="currentColor" fill={filled ? INK : LIGHT_BLUE} {...line} />
      ))}
      {icon.accent?.map((d, i) => (
        <path key={`a${i}`} d={d} stroke={accent} fill={filled && icon.accentStaysBlue ? BLUE : "none"} {...line} />
      ))}
      {icon.dots?.map(([cx, cy], i) => <circle key={`d${i}`} cx={cx} cy={cy} r={1.25} fill={accent} />)}
    </>
  );
}

/**
 * `selected` shows the Fill style. Otherwise Outline, switching to Fill while the parent
 * `.group` (the nav item) is pressed.
 */
export function NavIcon({ name, selected, size = 20 }: { name: NavIconName; selected: boolean; size?: number }) {
  const icon = ICONS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 overflow-visible">
      {selected ? (
        <Glyph icon={icon} filled />
      ) : (
        <>
          <g className="group-active:hidden">
            <Glyph icon={icon} filled={false} />
          </g>
          <g className="hidden group-active:inline">
            <Glyph icon={icon} filled />
          </g>
        </>
      )}
    </svg>
  );
}
