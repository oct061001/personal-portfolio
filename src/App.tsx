import { HeaderBlock } from './blocks/HeaderBlock';
import { HeroBlock } from './blocks/HeroBlock';
import { ServicesBlock } from './blocks/ServicesBlock';
import { SystemsBlock } from './blocks/SystemsBlock';
import { ExperienceBlock } from './blocks/ExperienceBlock';
import { SkillsBlock } from './blocks/SkillsBlock';
import { ContactBlock } from './blocks/ContactBlock';
import { FooterBlock } from './blocks/FooterBlock';
import { useSectionNavigation } from './hooks/useSectionNavigation';
import { LanguageProvider } from './i18n/LanguageContext';

export function App() {
  const { activeSection, navigateToSection } = useSectionNavigation();

  return (
    <LanguageProvider>
      <div className="portfolio-shell">
        <HeaderBlock activeSection={activeSection} onNavigate={navigateToSection} />

        <main id="main-content" tabIndex={-1}>
          <HeroBlock onNavigate={navigateToSection} />
          <ServicesBlock />
          <SystemsBlock />
          <ExperienceBlock />
          <SkillsBlock />
          <ContactBlock />
        </main>

        <FooterBlock />
      </div>
    </LanguageProvider>
  );
}

export default App;
