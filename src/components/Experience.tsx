import Image from "next/image";
import { asset } from "@/lib/assets";

/**
 * Framer `Experience` (N2p_KTqQh), docs/components.md §3.3.
 * Row: gap 10, padding 3/15/3/5, radius 30. Logo 39×39 radius 10.
 * Company Poppins 500 1rem ls -0.02em; Position Poppins 400 0.8rem. "past" = Grey text.
 * Phone variant: Company 0.8rem, Position 0.7rem.
 */
export function Experience({
  logo,
  company,
  position,
  past = false,
}: {
  /** Framer asset id; omitted = Adobe logo (component default) */
  logo?: string;
  company: string;
  position: string;
  past?: boolean;
}) {
  const img = asset(logo ?? "2DvMRMPH7O5RhdGfeybcKbNb99g.png");
  const color = past ? "text-grey" : "text-black";
  return (
    <div className="flex w-full items-start gap-2.5 overflow-hidden rounded-[30px] py-[3px] pl-[5px] pr-[15px]">
      <Image src={img.src} alt="" width={39} height={39} className="size-[39px] shrink-0 rounded-[10px] object-cover" />
      <div className={`flex flex-col justify-center self-stretch ${color}`}>
        <p className="mobile-body text-[0.8rem] font-medium tracking-[-0.02em] tablet:text-base">{company}</p>
        <p className="mobile-body whitespace-nowrap text-[0.7rem] leading-[1.4em] tablet:text-[0.8rem]">{position}</p>
      </div>
    </div>
  );
}
