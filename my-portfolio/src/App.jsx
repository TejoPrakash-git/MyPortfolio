
import { useEffect } from 'react';
import PillNav from './components/PillNav';
import logo from './assets/logo.png';
import ProfileCard from './components/ProfileCard';
import DotGrid from './components/DotGrid';
import './App.css';

// Import GSAP and required plugins
import { gsap } from 'gsap';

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

     
      <section className="profile-section">
        <ProfileCard
          name="Tejo Prakash"
          title="Software Engineer"
          handle="TejoPrkash-git"
          status="Online"
          contactText="Contact Me"
          avatarUrl="/avatar.jpg"
          miniAvatarUrl="/avatar.jpg"
          onContactClick={() => alert('Contact button clicked!')}
          enableTilt={true}
        />
      </section>

    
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