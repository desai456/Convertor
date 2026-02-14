import React from 'react';
import SmartConverter from './SmartConverter';

const Hero = () => {
  return (
    <section className="relative py-20 px-4 overflow-hidden bg-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-50/50 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-red-50/30 to-transparent pointer-events-none opacity-60" />
      
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.1]">
            Every tool you need to work with <br />
            <span className="text-primary">PDFs in one place</span>
          </h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => document.getElementById('tools-section').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all transform hover:-translate-y-0.5 shadow-lg"
            >
              Explore All Tools
            </button>
            <button className="px-8 py-3 bg-white text-gray-900 font-bold border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
              Read Documentation
            </button>
          </div>
        </div>

        {/* Right Content - Smart Converter Widget */}
        <div className="relative">
           {/* Abstract shapes/blobs behind widget */}
           <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
           <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
           
           <SmartConverter />
        </div>
      </div>
    </section>
  );
};

export default Hero;
