import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { SmoothAnchor } from "@/components/layout/smooth-anchor";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Specializations } from "@/components/sections/specializations";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { getContent } from "@/lib/content-store";

export default async function Home() {
  // Cached and prerendered; refreshed the moment content is saved in /admin.
  const content = await getContent();
  const { profile } = content;
  const currentJob = content.experience.jobs.find((j) => j.current);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    alumniOf: content.experience.education[0]?.school,
    worksFor: currentJob ? { "@type": "Organization", name: currentJob.company } : undefined,
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
    knowsAbout: content.specializations.items.map((i) => i.title),
  };

  return (
    <>
      <SmoothAnchor />
      <Navbar name={profile.name} initials={profile.initials} github={profile.github} linkedin={profile.linkedin} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero profile={profile} />
        <About about={content.about} />
        <Specializations data={content.specializations} />
        <Experience data={content.experience} />
        <Projects data={content.projects} />
        <Skills data={content.skills} />
        <Contact profile={profile} contact={content.contact} />
      </main>
      <Footer profile={profile} />
      <BackToTop />
      <script
        type="application/ld+json"
        // Admin-edited text, serialized as JSON with "\u003c" escaped so it can't close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
