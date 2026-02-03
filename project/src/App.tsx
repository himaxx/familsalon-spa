import { useState } from 'react';
import './index.css';

// Scenes
import Intro from './scenes/Intro';
import Hero from './scenes/Hero';
import Atmosphere from './scenes/Atmosphere';
import Treatments from './scenes/Treatments';
import Packages from './scenes/Packages';
import Reviews from './scenes/Reviews';
import Membership from './scenes/Membership';
import Location from './scenes/Location';

// Components
import Navigation from './components/Navigation';
import WhatsAppHalo from './components/WhatsAppHalo';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && <Intro onEnter={() => setShowIntro(false)} />}

      {!showIntro && (
        <main className="app-main">
          <Navigation />
          <WhatsAppHalo />

          <div id="home">
            <Hero />
          </div>

          <div id="atmosphere">
            <Atmosphere />
          </div>

          <div id="treatments">
            <Treatments />
          </div>

          <div id="packages">
            <Packages />
          </div>

          <div id="reviews">
            <Reviews />
          </div>

          <div id="membership">
            <Membership />
          </div>

          <div id="location">
            <Location />
          </div>
        </main>
      )}
    </>
  );
}

export default App;
