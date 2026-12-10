"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KettlebellIcon } from "./icons";

const links = [
  { href: "/directory", label: "Find a Coach" },
  { href: "/styles", label: "Styles" },
  { href: "/exercises", label: "Exercises" },
  { href: "/events", label: "Events" },
  { href: "/people", label: "People" },
  { href: "/learn/certifications", label: "Certifications" },
];

export function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <Link href="/" className="logo">
          <KettlebellIcon />
          Kettlebell Authority
        </Link>
        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="nav-cta">
          <Link href="/for-business" className="btn btn-ghost btn-sm">List your business</Link>
          <Link href="/directory" className="btn btn-primary btn-sm">Search</Link>
        </div>
      </div>
    </nav>
  );
}
