
import { useEffect } from 'react';
import PillNav from './components/PillNav';
import logo from './assets/logo.png';
import ProfileCard from './components/ProfileCard';
import DotGrid from './components/DotGrid';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import CircularGallery from './components/CircularGallery';
import LogoLoop from './components/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';
import './App.css';
import { gsap } from 'gsap';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

const imageLogos = [
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
];


function App() {
  useEffect(() => {
    // Initialize animations when component mounts
    gsap.config({
      nullTargetWarn: false,
      autoSleep: 60
    });

    // Add animation for profile card
    gsap.fromTo('.profile-section', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.5 }
    );

    // Add animation for dot grid
    gsap.fromTo('.dot-grid-background', 
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: 'power2.inOut' }
    );
  }, []);

  return (
    <div className="App">
      
      <section className="landing-section">
        
        <PillNav
          logo={logo}
          logoAlt="Company Logo"
          items={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' }
          ]}
          activeHref="/"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#000000"
          pillColor="#ffffff"
          hoveredPillTextColor="#ffffff"
          pillTextColor="#000000"
          initialLoadAnimation={true}
        />
        <div className="scroll-down-prompt">
         
        </div>
      </section>

      {/* for Know Tech Section */}
      <div style={{ height: '200px', position: 'relative', overflow: 'hidden'}}>
        <LogoLoop
          logos={techLogos}
          speed={120}
          direction="left"
          logoHeight={48}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
          ariaLabel="Technology partners"
        />
      </div>

     
      <section className="profile-section">
        <ProfileCard
          name="Tejo Prakash"
          title="Software Engineer"
          handle="TejoPrakash-git"
          status="Online"
          contactText="Contact Me"
          avatarUrl="/avatar.jpg"
          miniAvatarUrl="/avatar.jpg"
          onContactClick={() => alert('Contact button clicked!')}
          enableTilt={true}
        />
      </section>

      {/* For Projects Section */}
      <ScrollStack>
          <ScrollStackItem>
            <h2>Card 1</h2>
            <p>This is the first card in the stack</p>
          </ScrollStackItem>
          <ScrollStackItem>
            <h2>Card 2</h2>
            <p>This is the second card in the stack</p>
          </ScrollStackItem>
          <ScrollStackItem>
            <h2>Card 3</h2>
            <p>This is the third card in the stack</p>
          </ScrollStackItem>
        </ScrollStack>

      {/* for About Section */}
      <div style={{ height: '600px', position: 'relative' }}>
  <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}/>
        </div>
    
      <div className="dot-grid-background">
        <DotGrid
          dotSize={5}
          gap={15}
          baseColor="#271E37"
          activeColor="#5227FF"
          proximity={120}
          speedTrigger={50}
          shockRadius={200}
          shockStrength={8}
        />
      </div>
    </div>
  );
}

export default App;