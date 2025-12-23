import React from 'react';
import appleImg from '../assets/apple.png';

// Import badge images
import picsImg from '../assets/pics.png';
import teamworkImg from '../assets/teamwork.png';
import secureImg from '../assets/secure.png';
import wifiImg from '../assets/wifi.png';
import planImg from '../assets/plan.png';
import converterImg from '../assets/converter.png';
import manageImg from '../assets/manage.png';
import codeImg from '../assets/code.png';
import setappLogo from '../assets/setapp-icon-birthday-15.png';

const HeroSection = () => {
  return (
    <section className="relative bg-[#2d2d33] text-white overflow-hidden min-h-screen flex items-center py-16">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="relative">

          {/* Left Floating Badges - Desktop Only */}
          <div className="hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-64 space-y-8">
            <div style={{ animationDelay: '0s' }}>
              <img
                src={picsImg}
                alt="Work with Pics"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0s'
                }}
              />
            </div>
            <div className="ml-12" style={{ animationDelay: '0.2s' }}>
              <img
                src={teamworkImg}
                alt="Boost Teamwork"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.2s'
                }}
              />
            </div>
            <div className="ml-8" style={{ animationDelay: '0.4s' }}>
              <img
                src={secureImg}
                alt="Stay Secure"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.4s'
                }}
              />
            </div>
          </div>

          {/* Right Floating Badges - Desktop Only */}
          <div className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-64 space-y-8">
            <div className="flex justify-end" style={{ animationDelay: '0.1s' }}>
              <img
                src={wifiImg}
                alt="Fix WiFi"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.1s'
                }}
              />
            </div>
            <div className="flex justify-end mr-12" style={{ animationDelay: '0.3s' }}>
              <img
                src={planImg}
                alt="Plan Your Day"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.3s'
                }}
              />
            </div>
            <div className="flex justify-end mr-6" style={{ animationDelay: '0.5s' }}>
              <img
                src={converterImg}
                alt="Connect Your Devices"
                className="w-56 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.5s'
                }}
              />
            </div>
            <div className="flex justify-end mr-8" style={{ animationDelay: '0.6s' }}>
              <img
                src={manageImg}
                alt="Manage Your Mac"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.6s'
                }}
              />
            </div>
            <div className="flex justify-end mr-16" style={{ animationDelay: '0.8s' }}>
              <img
                src={codeImg}
                alt="Code Easier"
                className="w-64 drop-shadow-2xl transform transition-transform hover:scale-105"
                style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.8s'
                }}
              />
            </div>
          </div>

          {/* Center Content */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">

            {/* Setapp Logo */}
            <div className="mb-12">
              <img
                src={setappLogo}
                alt="Setapp Logo"
                className="w-28 h-28 md:w-32 md:h-32 drop-shadow-2xl"
              />
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-12">
              <div className="mb-2">Dozens of apps.</div>
              <div className="mb-4">One subscription.</div>
              <div>$9.99</div>
            </h1>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold text-base hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                Try free for 7 days
              </button>

              <button className="bg-white text-black p-4 rounded-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center w-14 h-14">
                <img src={appleImg} alt="Apple" className="w-7 h-7" />
              </button>

              <button className="bg-white text-gray-900 p-4 rounded-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center w-14 h-14">
                <svg width="28" height="28" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
                  <path d="M533.5 278.4c0-18.5-1.5-37.1-4.7-55.3H272.1v104.8h147c-6.1 33.8-25.7 63.7-54.4 82.7v68h87.7c51.5-47.4 81.1-117.1 81.1-197.2z" fill="#4285f4" />
                  <path d="M272.1 544.3c73.4 0 135.3-24.1 180.4-65.7l-87.7-68c-24.4 16.6-55.9 26-92.6 26-71 0-131.2-47.9-152.8-112.3H28.9v70.1c46.2 91.9 140.3 149.9 243.2 149.9z" fill="#34a853" />
                  <path d="M119.3 324.3c-11.4-33.8-11.4-70.4 0-104.2V150H28.9c-38.6 76.9-38.6 167.1 0 244l90.4-70.1z" fill="#fbbc05" />
                  <path d="M272.1 107.7c38.8-.6 76.3 14 104.4 40.8l77.7-77.7C405 24.6 339.7-.8 272.1 0 169.2 0 75.1 58 28.9 150l90.4 70.1c21.5-64.5 81.8-112.4 152.8-112.4z" fill="#ea4335" />
                </svg>
              </button>
            </div>

            {/* Subtitle */}
            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              Power up your workflow with Setapp, a smart way to get apps.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
