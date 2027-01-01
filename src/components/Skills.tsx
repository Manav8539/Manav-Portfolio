import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="shell py-20">
      <h2 className="text-3xl font-bold">Skills</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(([group, items]) => (
          <div key={group} className="box transition-colors hover:border-brand">
            <h3 className="text-xl font-semibold">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className="rounded-md border border-mute/30 px-3 py-1 hover:text-mint">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
