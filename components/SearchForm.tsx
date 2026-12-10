import { styles } from "@/lib/data/styles";

export function SearchForm({ q = "", style = "", type = "" }: { q?: string; style?: string; type?: string }) {
  return (
    <form className="search" action="/directory" method="get" role="search">
      <div className="field">
        <label htmlFor="q">Where or who</label>
        <input id="q" name="q" defaultValue={q} placeholder="City, state or name" />
      </div>
      <div className="field">
        <label htmlFor="style">Style</label>
        <select id="style" name="style" defaultValue={style}>
          <option value="">Any style</option>
          {styles.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="type">Type</label>
        <select id="type" name="type" defaultValue={type}>
          <option value="">Gyms &amp; coaches</option>
          <option value="gym">Gyms</option>
          <option value="coach">Coaches</option>
          <option value="club">Sport clubs</option>
          <option value="online">Online coaching</option>
        </select>
      </div>
      <button className="btn btn-primary" type="submit">Search</button>
    </form>
  );
}
