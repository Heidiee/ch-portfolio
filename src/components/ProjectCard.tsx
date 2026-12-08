import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/assets";

/**
 * Framer `card_2` (vIa9cZMdZ), docs/components.md §3.1.
 * Root: column, gap 10, padding 10/10/20, radius 20, bg rgba(225,237,245,.5).
 * Image radius 14 at natural aspect; tag pills (top of image) fade in on hover (0.4s tween),
 * Dark blue fill with Blue-gray text. Title + description below the image.
 * Card text lives in src/content/home-projects.ts.
 */
export function ProjectCard({
  href,
  image,
  title,
  description,
  tags,
  placeholder = false,
}: {
  href?: string;
  /** Framer asset id */
  image: string;
  title: string;
  /** Short line under the title */
  description?: string;
  tags: string[];
  /** Invisible spacer card (Framer used an opacity-0 card to keep a half-width row) */
  placeholder?: boolean;
}) {
  const img = asset(image);
  const body = (
    <div className="group flex flex-col gap-2.5 rounded-card bg-card-tint px-2.5 pb-5 pt-2.5 transition-colors duration-400">
      <div className="relative overflow-hidden rounded-[14px]">
        <Image
          src={img.src}
          alt=""
          width={img.width ?? 1302}
          height={img.height ?? 976}
          sizes="(width >= 1200px) 411px, (width >= 810px) 428px, 100vw"
          className="h-auto w-full"
        />
        <div className="absolute left-0 top-0 flex gap-2 p-2.5 opacity-0 transition-opacity duration-[800ms] ease-framer group-hover:opacity-100 group-hover:duration-400">
          {tags.map((t) => (
            <span key={t} className="text-body-small rounded-[20px] bg-dark-blue px-2.5 py-[3px] !text-blue-gray">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5 px-[5px]">
        <h3 className="text-h6b !text-black">{title}</h3>
        {description ? <p className="text-body !text-darker-grey">{description}</p> : null}
      </div>
    </div>
  );

  if (placeholder) return <div aria-hidden className="hidden w-full flex-1 opacity-0 desktop:block">{body}</div>;

  return (
    <Link href={href ?? "#"} className="block w-full flex-1">
      {body}
    </Link>
  );
}
