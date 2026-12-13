import { HeaderBlock } from './blocks/HeaderBlock';
import { HeroBlock } from './blocks/HeroBlock';
import { ServicesBlock } from './blocks/ServicesBlock';
import { SystemsBlock } from './blocks/SystemsBlock';
import { ExperienceBlock } from './blocks/ExperienceBlock';
import { SkillsBlock } from './blocks/SkillsBlock';
import { CredentialsBlock } from './blocks/CredentialsBlock';
import { ContactBlock } from './blocks/ContactBlock';
import { FooterBlock } from './blocks/FooterBlock';
import { useScrollRevealFallback } from './hooks/useScrollRevealFallback';

export function App() {
  useScrollRevealFallback();

  return (
    <div className="portfolio-shell">
      <HeaderBlock />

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
