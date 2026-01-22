import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompanyIntro } from './components/CompanyIntro';
import { CoreBusiness } from './components/CoreBusiness';
import { ServiceDetail } from './components/ServiceDetail';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SERVICE_USER_MGMT, SERVICE_OPS, SERVICE_PAY } from './constants';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Module 1: Visual Hero (Banner) */}
        <Hero />
        
        {/* Module 2: Company Intro (White) */}
        <CompanyIntro />
        
        {/* Module 3: Core Business Overview (Blue) */}
        <CoreBusiness />
        
        {/* Module 4: User Management (White) */}
        <ServiceDetail 
          data={SERVICE_USER_MGMT} 
          isReversed={false} 
          bgGray={false}
        />
        
        {/* Module 5: Intelligent Operations (Blue) */}
        <ServiceDetail 
          data={SERVICE_OPS} 
          isReversed={true} 
          bgGray={true}
        />
        
        {/* Module 6: Payment Settlement AI (White) */}
        <ServiceDetail 
          data={SERVICE_PAY} 
          isReversed={false} 
          bgGray={false}
        />
        
        {/* Module 7: Contact Us (Blue) */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;