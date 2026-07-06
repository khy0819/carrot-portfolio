import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { UserFlow } from "./components/sections/UserFlow";
import { Metrics } from "./components/sections/Metrics";
import { DesignSystem } from "./components/sections/DesignSystem";
import { TypographyScale } from "./components/sections/TypographyScale";
import { ResearchApproach } from "./components/sections/ResearchApproach";
import { TechStack } from "./components/sections/TechStack";
import { Experience } from "./components/sections/Experience";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <UserFlow />
        <Projects />
        <Metrics />
        <DesignSystem />
        <TypographyScale />
        <ResearchApproach />
        <TechStack />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

export default App;
