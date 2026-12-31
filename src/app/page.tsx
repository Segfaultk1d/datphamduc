import { EmblemDefs } from '@/components/art';
import { GridBackground } from '@/components/GridBackground';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About, Career, Contact, DoneProjects, Interests, NowProjects, Skills } from '@/components/sections';
import { TvIntro } from '@/components/TvIntro';
import { profile } from '@/data/profile';

export default function Home() {
  const { name, role, tagline } = profile;
  return (
    <>
      <a className="skip" href="#main">Tới nội dung chính</a>
      <TvIntro />
      <GridBackground />
      <div className="crt" aria-hidden="true" />
      <EmblemDefs />
      <Header />
      <main id="main">
        <Hero name={name} role={role} tagline={tagline} />
        <About />
        <NowProjects />
        <DoneProjects />
        <Skills />
        <Career />
        <Interests />
        <Contact />
      </main>
      <footer><span>© {name.first} {name.last}</span><a href="#top">Về đầu trang</a></footer>
    </>
  );
}
