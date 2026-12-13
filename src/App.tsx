import { HeaderBlock } from './blocks/HeaderBlock';
import { HeroBlock } from './blocks/HeroBlock';
import { ServicesBlock } from './blocks/ServicesBlock';
import { SystemsBlock } from './blocks/SystemsBlock';
import { ExperienceBlock } from './blocks/ExperienceBlock';
import { SkillsBlock } from './blocks/SkillsBlock';
import { CredentialsBlock } from './blocks/CredentialsBlock';
import { ContactBlock } from './blocks/ContactBlock';
import { FooterBlock } from './blocks/FooterBlock';
import { useSectionNavigation } from './hooks/useSectionNavigation';

export function App() {
  const { activeSection, lockNavTarget } = useSectionNavigation();

  return (
    <div className="portfolio-shell">
      <HeaderBlock activeSection={activeSection} onNavigate={lockNavTarget} />

      <main id="main-content" tabIndex={-1}>
        <HeroBlock />
        <ServicesBlock />
        <SystemsBlock />
        <ExperienceBlock />
        <SkillsBlock />
        <CredentialsBlock />
        <ContactBlock />
      </main>

      <FooterBlock />
    </div>
  );
}

export default App;
