import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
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
        {/* Module 1: Introduction */}
        <Hero />
        
        {/* Module 2: Core Business Overview */}
        <CoreBusiness />
        
        {/* Module 3: User Management */}
        <ServiceDetail 
          data={SERVICE_USER_MGMT} 
          isReversed={false} 
          bgGray={true}
        />
        
        {/* Module 4: Intelligent Operations */}
        <ServiceDetail 
          data={SERVICE_OPS} 
          isReversed={true} 
          bgGray={false}
        />
        
        {/* Module 5: Payment Settlement AI */}
        <ServiceDetail 
          data={SERVICE_PAY} 
          isReversed={false} 
          bgGray={true}
        />
        
        {/* Module 6: Contact Us */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;