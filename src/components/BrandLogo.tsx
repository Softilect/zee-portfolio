import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/content";

const LOGO_WIDTH = 265;
const LOGO_HEIGHT = 226;

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  showRole?: boolean;
  href?: string;
};

export function BrandLogo({
  className = "",
  imageClassName = "h-14 w-auto sm:h-16",
  showRole = false,
  href = "/",
}: BrandLogoProps) {
  const content = (
    <>
      <Image
        src={siteConfig.logoPath}
        alt={siteConfig.name}
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        className={`block shrink-0 object-contain object-left ${imageClassName}`}
        priority
      />
      {showRole && (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-purple">
          {siteConfig.role}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`inline-flex flex-col items-start gap-1.5 transition-opacity hover:opacity-85 ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
      {content}
    </div>
  );
}
