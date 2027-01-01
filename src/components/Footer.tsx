import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center gap-6 py-10">
      <p className="mr-auto">© {new Date().getFullYear()} {profile.name}</p>
      <a className="link" href={profile.github} target="_blank" rel="noopener">GitHub</a>
      <a className="link" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
      <a className="link" href="#top">Back to top<ArrowUp size={16} /></a>
    </footer>
  );
}
