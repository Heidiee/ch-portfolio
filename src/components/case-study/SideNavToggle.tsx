"use client";

/**
 * Side-navigation toggle (Figma: Portfolio-website, nodes 1074:1072 inactive / 1074:1073 active).
 * Pill: Blue-gray, padding 2, radius 40, 79×28. Knob 38×24 (radius 12) holding a "sidebar" icon.
 *  - inactive (nav hidden): knob on the left, light knob (#F2F8FC) with Dark-blue outline icon
 *  - active (nav shown):    knob on the right, Dark-blue knob with light filled icon
 * The knob slides (37px) and its colors/icon cross-fade.
 */
export function SideNavToggle({
  active,
  onToggle,
  controls,
}: {
  active: boolean;
  onToggle: () => void;
  /** id of the element this toggle shows/hides */
  controls: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={active}
      aria-controls={controls}
      aria-label={active ? "Hide section navigation" : "Show section navigation"}
      title={active ? "Hide section navigation" : "Show section navigation"}
      className="group relative flex h-7 w-[79px] shrink-0 items-center rounded-[40px] bg-blue-gray p-[2px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-dark-blue"
    >
      <span
        aria-hidden
        className={`relative block h-6 w-[38px] rounded-[12px] transition-[transform,background-color] duration-300 ease-framer motion-reduce:transition-none ${
          active ? "translate-x-[37px] bg-dark-blue" : "translate-x-0 bg-[#F2F8FC] group-hover:bg-white"
        }`}
      >
        <svg viewBox="0 0 38 24" width="38" height="24" className="absolute inset-0" fill="none">
          {/* inactive: outline sidebar icon */}
          <path
            className={`transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-0" : "opacity-100"}`}
            fill="#1C6BA0"
            d="M11.6155 19C11.168 19 10.7868 18.8427 10.472 18.528C10.1573 18.2132 10 17.832 10 17.3845V6.6155C10 6.168 10.1573 5.78683 10.472 5.472C10.7868 5.15733 11.168 5 11.6155 5H26.3845C26.832 5 27.2132 5.15733 27.528 5.472C27.8427 5.78683 28 6.168 28 6.6155V17.3845C28 17.832 27.8427 18.2132 27.528 18.528C27.2132 18.8427 26.832 19 26.3845 19H11.6155ZM16 18H26.3845C26.564 18 26.7115 17.9423 26.827 17.827C26.9423 17.7115 27 17.564 27 17.3845V6.6155C27 6.436 26.9423 6.2885 26.827 6.173C26.7115 6.05767 26.564 6 26.3845 6H16V18ZM15 18V6H11.6155C11.436 6 11.2885 6.05767 11.173 6.173C11.0577 6.2885 11 6.436 11 6.6155V17.3845C11 17.564 11.0577 17.7115 11.173 17.827C11.2885 17.9423 11.436 18 11.6155 18H15Z"
          />
          {/* active: filled sidebar icon */}
          <path
            className={`transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
            fill="#F2F8FC"
            d="M11.6155 19C11.1712 19 10.7908 18.8418 10.4745 18.5255C10.1582 18.2092 10 17.8288 10 17.3845V6.6155C10 6.17117 10.1582 5.79083 10.4745 5.4745C10.7908 5.15817 11.1712 5 11.6155 5H15V19H11.6155ZM16 19V5H26.3845C26.8288 5 27.2092 5.15817 27.5255 5.4745C27.8418 5.79083 28 6.17117 28 6.6155V17.3845C28 17.8288 27.8418 18.2092 27.5255 18.5255C27.2092 18.8418 26.8288 19 26.3845 19H16Z"
          />
        </svg>
      </span>
    </button>
  );
}
