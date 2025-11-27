import { AboutSection } from "@/components/layout/About/AboutSection";
import { ContactSection } from "@/components/layout/Contact/ContactSection";
import { HeroContent } from "@/components/layout/Hero/HeroContent";
import { ProjectsSection } from "@/components/layout/Projects/ProjectsSection";
import { SkillsSection } from "@/components/layout/Skills/SkillsSection";

export const HomePage = () => {
    const name: string = "Marlon Negrete";
    return (
        <>
            <HeroContent name={name} />

            {/* About Section */}
            <AboutSection />

            {/* Skills Section */}
            <SkillsSection />

            {/* Projects Section */}
            <ProjectsSection />

            {/* Contact Section */}
            <ContactSection />
        </>
    )
}
