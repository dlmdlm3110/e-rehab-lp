
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { UsageSteps } from './components/UsageSteps';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <UsageSteps />
      </main>
      <Footer />
    </div>
  );
}

export default App;
