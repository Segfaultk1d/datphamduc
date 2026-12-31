import { EmblemDefs } from '@/components/art';
import { GridBackground } from '@/components/GridBackground';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About, Career, Contact, DoneProjects, Footer, Interests, NowProjects, Skills, SkipLink } from '@/components/sections';
import { TvIntro } from '@/components/TvIntro';

export default function Home() {
  return (
    <>
      <SkipLink />
      <TvIntro />
      <GridBackground />
      <div className="crt" aria-hidden="true" />
      <EmblemDefs />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <NowProjects />
        <DoneProjects />
        <Skills />
        <Career />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
