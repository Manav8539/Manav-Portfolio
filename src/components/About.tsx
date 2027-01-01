import { profile } from "@/data/portfolio";

export default function About() {
  const facts = [["Degree", "B.E. Computer Science and Engineering"], ["University", "Chandigarh University"], ["Home", "Koderma, Jharkhand"], ["Interests", "Backend, full stack, AI integration"]];
  return (
    <section id="about" className="bg-card/40 py-20">
      <div className="shell grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">About me</h2>
          <p className="mt-4 text-lg text-mute">{profile.about}</p>
          <p className="mt-4 border-l-4 border-brand pl-4">I like to understand a problem end to end before fixing it.</p>
        </div>
        <dl className="box space-y-4">
          {facts.map(([k, v]) => <div key={k}><dt className="text-mint">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
