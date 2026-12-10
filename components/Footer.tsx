import Link from "next/link";
import { KettlebellIcon } from "./icons";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" style={{ color: "var(--text)" }}>
              <KettlebellIcon />
              Kettlebell Authority
            </Link>
            <p style={{ marginTop: 14, maxWidth: 320 }}>{site.tagline}. Every style, every school, every coach.</p>
          </div>
          <div>
            <h4>Find</h4>
            <ul>
              <li><Link href="/directory">Directory</Link></li>
              <li><Link href="/directory/online">Online coaching</Link></li>
              <li><Link href="/directory?type=club">Kettlebell sport clubs</Link></li>
              <li><Link href="/events">Events</Link></li>
            </ul>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li><Link href="/styles">Styles</Link></li>
              <li><Link href="/exercises">Exercise library</Link></li>
              <li><Link href="/learn/certifications">Certifications</Link></li>
              <li><Link href="/people">People &amp; podcasts</Link></li>
            </ul>
          </div>
          <div>
            <h4>For business</h4>
            <ul>
              <li><Link href="/for-business">Pricing</Link></li>
              <li><Link href="/add-listing">Add your business</Link></li>
              <li><Link href="/add-listing?claim=1">Claim a listing</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.domain}</span>
          <span>Independent. Not affiliated with any certification body or equipment brand.</span>
        </div>
      </div>
    </footer>
  );
}
