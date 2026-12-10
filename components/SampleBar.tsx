/** Shown while the site runs on placeholder listings and events. Remove once real data is in. */
export function SampleBar() {
  if (process.env.NEXT_PUBLIC_HIDE_SAMPLE_NOTICE === "1") return null;
  return (
    <div className="sample-bar" role="note">
      Preview build: gyms, coaches, reviews and events shown are sample data, not real businesses.
    </div>
  );
}
