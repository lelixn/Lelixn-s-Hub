"use client";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        <p className="text-muted-foreground text-sm m-0">
          © {year} Lelin Panda. All rights reserved.
        </p>

        <div className="flex gap-6 flex-wrap">
          <Link
            href="/experience"
            className="text-muted-foreground text-sm no-underline hover:text-foreground transition-colors"
          >
            Resume
          </Link>
          <Link
            href="/uses"
            className="text-muted-foreground text-sm no-underline hover:text-foreground transition-colors"
          >
            Uses
          </Link>
          <Link
            href="/now"
            className="text-muted-foreground text-sm no-underline hover:text-foreground transition-colors"
          >
            Now
          </Link>
          <Link
            href="/changelog"
            className="text-muted-foreground text-sm no-underline hover:text-foreground transition-colors"
          >
            Changelog
          </Link>
        </div>
      </div>
    </footer>
  );
}
