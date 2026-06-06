import { GraduationCap } from "lucide-react";
import { personal } from "@/data/personal";
import SectionHeading from "@/app/components/ui/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="About Me"
          subtitle="A bit about my background and what drives me."
        />

        <p className="text-base leading-relaxed text-muted sm:text-lg">
          I&apos;m a recent computer science graduate with a deep interest in
          immersive technology — from building interactive 3D experiences to
          exploring the frontiers of virtual and augmented reality. I&apos;m
          excited to continue this journey with a Master&apos;s in VR/AR
          Technology at Lund University.
        </p>

        {/* Education timeline */}
        <div className="mt-12 space-y-6">
          {personal.education.map((edu, index) => (
            <div key={edu.degree} className="relative flex gap-5">
              {/* Timeline line */}
              {index < personal.education.length - 1 && (
                <div className="absolute left-[11px] top-8 h-full w-px bg-zinc-300 dark:bg-zinc-700" />
              )}

              {/* Icon */}
              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center">
                <GraduationCap size={20} className="text-accent" aria-hidden="true" />
              </div>

              {/* Content */}
              <div className="pb-6">
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-sm text-muted">
                  {edu.school} · {edu.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
