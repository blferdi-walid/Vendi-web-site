import React from 'react';
import Hero from '../Hero';
import Highlights from '../Highlights';
import Products from '../Products';

function Home() {
  return (
    <div>
      <Hero />
      <div className="p-8">
        <Highlights />
        <Products />
      </div>
    </div>
  );
}

export default Home;
