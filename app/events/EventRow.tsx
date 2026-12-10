import type { KbEvent } from "@/lib/types";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export function EventRow({ event: e }: { event: KbEvent }) {
  return (
    <div className="row">
      <div className="tag">{fmt.format(new Date(e.date + "T00:00:00Z"))}</div>
      <div>
        <div>{e.name}</div>
        <div className="kind">{e.kind.toUpperCase()}{e.sample ? " · SAMPLE" : ""}</div>
      </div>
      <div className="where">{e.city}, {e.state.toUpperCase()}</div>
    </div>
  );
}
