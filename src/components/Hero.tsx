import { Briefcase, Code, Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="shell grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="text-lg text-mint">{profile.name}, Software Engineer</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Building thoughtful software. Solving meaningful problems.</h1>
        <p className="mt-6 max-w-xl text-lg text-mute">Computer Science undergraduate focused on backend and full-stack development with Node.js, React and databases.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn">Explore projects</a>
          <a href="/resume/resume.pdf" download className="btn-line"><Download size={18} />Download resume</a>
          <a href="#contact" className="btn-line">Contact me</a>
        </div>
        <div className="mt-6 flex gap-6">
          <a className="link" href={profile.github} target="_blank" rel="noopener"><Code size={18} />GitHub</a>
          <a className="link" href={profile.linkedin} target="_blank" rel="noopener"><Briefcase size={18} />LinkedIn</a>
        </div>
      </div>
      <div className="box overflow-x-auto font-mono text-sm leading-8" aria-label="Developer profile as code">
        <pre>{`const developer = {
  name: "Manav",
  focus: ["backend", "full stack"],
  stack: ["Node.js", "React", "SQL"],
  dsaSolved: "500+",
  graduating: 2027,
};`}</pre>
      </div>
    </section>
  );
}
