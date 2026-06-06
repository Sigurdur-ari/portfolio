import { ArrowDown } from "lucide-react";
import { personal } from "@/data/personal";
import Button from "@/app/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
        {personal.title}
      </p>
      <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
        Hi, I&apos;m <span className="text-accent">{personal.name}</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        {personal.tagline}
      </p>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button href="#projects">
          See My Work
          <ArrowDown size={16} aria-hidden="true" />
        </Button>
        <Button variant="outline" href="#contact">
          Get in Touch
        </Button>
      </div>
    </section>
  );
}
