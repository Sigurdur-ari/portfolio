import { Mail, Download } from "lucide-react";
import { personal } from "@/data/personal";
import Button from "@/app/components/ui/Button";

function GitHubIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="bg-surface px-6 py-24 dark:bg-surface-dark">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-3 text-lg text-muted">
          Whether it&apos;s a project idea, collaboration, or just saying hi —
          feel free to reach out.
        </p>

        {/* Social links */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-foreground"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-foreground"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="text-muted transition-colors hover:text-foreground"
            aria-label="Send email"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </div>

        {/* Resume download */}
        <div className="mt-8">
          <Button href="/Sigurdur_Ari_CV_English.pdf" download variant="outline">
            <Download size={16} aria-hidden="true" />
            Download Resume
          </Button>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
