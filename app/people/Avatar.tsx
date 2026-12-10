const COLORS = ["var(--accent)", "var(--kb16)", "var(--kb24)", "var(--kb20)", "var(--kb32)", "var(--text)"];

export function Avatar({ name, index }: { name: string; index: number }) {
  const letters = name.replace(/^r\//, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="avatar" style={{ background: COLORS[index % COLORS.length] }} aria-hidden="true">
      {letters}
    </div>
  );
}
