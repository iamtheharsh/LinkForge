import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ShortenForm from '../components/ShortenForm';
import ResultCard from '../components/ResultCard';
import FeatureCards from '../components/FeatureCards';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';
import { shortenLink } from '../services/api';

export default function Home({ theme, toggleTheme }) {
  const [result, setResult] = useState(null);

  const handleShortenSuccess = async (url, expiresIn) => {
    try {
      const data = await shortenLink(url, expiresIn);
      const fullResult = {
        ...data,
        originalURL: url
      };
      setResult(fullResult);
      return fullResult;
    } catch (err) {
      throw err;
    }
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main style={{ flex: 1 }}>
        <Hero />
        
        <ShortenForm onShortenSuccess={handleShortenSuccess} />
        
        {result && <ResultCard result={result} />}
        
        <FeatureCards />
        
        <HowItWorks />
      </main>

      <Footer />
    </>
  );
}
