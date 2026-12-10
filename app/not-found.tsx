import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: "120px 24px", textAlign: "center" }}>
      <div className="eyebrow">404</div>
      <h1 className="display" style={{ fontSize: "clamp(56px,9vw,120px)", margin: "16px 0" }}>Dropped it.</h1>
      <p className="lead" style={{ margin: "0 auto 28px" }}>That page doesn&apos;t exist. Let&apos;s get you back under the bell.</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/directory" className="btn btn-ghost">Find a coach</Link>
      </div>
    </div>
  );
}
