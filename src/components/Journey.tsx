import { achievements, certificates, journey } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="shell py-20">
      <h2 className="text-3xl font-bold">Journey</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <ol className="space-y-8 border-l-2 border-brand pl-6">
          {journey.map(([t, d]) => <li key={t}><h3 className="text-xl font-semibold">{t}</h3><p className="text-mute">{d}</p></li>)}
        </ol>
        <div className="box space-y-3">
          <h3 className="text-xl font-semibold">Achievements and certifications</h3>
          {achievements.map((a) => <p key={a}>{a}</p>)}
          {certificates.map(([t, u]) => <p key={u}><a className="link text-mint" href={u} target="_blank" rel="noopener">{t}</a></p>)}
        </div>
      </div>
    </section>
  );
}
