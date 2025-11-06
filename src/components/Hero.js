import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient and geometric shapes */}
      <div className="absolute inset-0 hero-bg">
        {/* Geometric shapes */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative w-96 h-96">
            {/* Large circle */}
            <div className="absolute inset-0 border-4 border-accent-blue/30 rounded-full"></div>
            {/* Inner dark circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-dark-blue rounded-full border border-border-gray"></div>
            {/* Grid lines */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent-blue/20 to-transparent"></div>
              <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent"></div>
            </div>
          </div>
        </div>
        
        {/* Additional geometric elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-accent-blue/20 rounded-lg rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-accent-blue/20 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 mb-8">
          <span className="text-accent-blue text-sm font-medium">YOUR ON-CHAIN CREDIT MATTERS</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Redefining <span className="text-gradient">Web3 Credit</span>
          <br />
          Boundaries
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Creditlink aims to build an AI-driven on-chain identity verification and credit scoring system, advancing the transformation of Web3 financial services toward collateral-free and inclusive access
        </p>

        {/* CTA Button */}
        <button className="btn-secondary text-lg px-8 py-4">
          Score Me
        </button>
      </div>
    </section>
  );
};

export default Hero;