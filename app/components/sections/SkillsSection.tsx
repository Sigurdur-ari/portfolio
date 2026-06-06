import { personal } from "@/data/personal";
import SectionHeading from "@/app/components/ui/SectionHeading";
import SkillBadge from "@/app/components/ui/SkillBadge";

const categoryLabels: Record<string, string> = {
  languages: "Languages",
  frameworks: "Frameworks & Libraries",
  tools: "Tools & Platforms",
  vrAr: "VR / AR",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-surface px-6 py-24 dark:bg-surface-dark">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with."
        />

        <div className="space-y-10">
          {Object.entries(personal.skills).map(([category, skills]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                {categoryLabels[category] ?? category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <SkillBadge key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
