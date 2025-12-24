import { useState } from 'react';
import setappLogo from '../assets/setapp-icon-birthday-15.png';

export default function PricingSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative max-w-[1200px] mx-auto -top-20">
      <div className="bg-white rounded-[20px] overflow-hidden transition-all duration-300">
        <div
          className="bg-white !rounded-[20px]  mx-auto px-4  mb-32 overflow-hidden transition-all duration-300"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
            boxShadow: isHovered
              ? '0 30px 80px rgba(0,0,0,0.2)'
              : '0 20px 60px rgba(0,0,0,0.15)',
          }}
        >
          <div className="px-8 md:px-20 md:py-24 text-center">
            <div className="mb-10 flex justify-center">
              <img
                src={setappLogo}
                alt="Setapp"
                className="w-20 h-20 md:w-24 md:h-24"
              />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1f] leading-tight mb-8">
              Superpowers starting
              <br />
              <span className="text-5xl md:text-6xl lg:text-7xl">$9.99/month.</span>
              <br />
              <span className="text-3xl md:text-4xl font-semibold">Free for 7 days.</span>
            </h2>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">

              <button
                className="w-full sm:w-auto bg-white text-[#2d2d33] border-2 border-[#2d2d33] px-12 py-4 rounded-lg font-semibold text-base md:text-lg hover:bg-[#f5f5f7] transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                More about Setapp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
