import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <BrandLogo
            href="/"
            showRole
            imageClassName="h-[80px] w-auto sm:h-[88px]"
          />
          <p className="text-sm text-slate sm:pt-2">{siteConfig.location}</p>
        </div>
        <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.name}</p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.resumePath}
              download
              className="transition-colors hover:text-signal-violet"
            >
              Resume
            </a>
            <Link
              href="/connect"
              className="transition-colors hover:text-signal-violet"
            >
              Ping Me
            </Link>
            <span className="text-slate/60">© {year}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
