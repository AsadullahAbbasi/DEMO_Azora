import { useState } from "react";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import svgPaths from "../imports/svg-yw6h6olomx";

function SetappLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8">
        <svg viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#4E5460" />
          <path d="M16 8L20 12L16 16L12 12L16 8Z" fill="#F1D2B7" />
          <path d="M16 16L20 20L16 24L12 20L16 16Z" fill="#D9B291" />
        </svg>
      </div>
      <span className="text-xl tracking-wider">SETAPP</span>
      <span className="text-xs opacity-60">by & MacPaw</span>
    </div>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#2d2d32] text-white sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <SetappLogo />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center flex-1 mx-8">
              {/* Search Bar */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for apps and guides"
                    className="w-full bg-[#1a1a1e] border border-white/10 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Desktop Menu Items */}
            <div className="hidden lg:flex items-center gap-6">
              <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <ShoppingBag className="w-4 h-4" />
                <span>Marketplace</span>
              </a>
              <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <User className="w-4 h-4" />
                <span>Membership</span>
              </a>
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Menu className="w-4 h-4" />
                <span>Menu</span>
              </button>
              <span className="text-white/40">|</span>
              <a href="#" className="hover:opacity-80 transition-opacity">
                Sign in
              </a>
              <button className="bg-white text-[#2d2d32] px-6 py-2 rounded-md hover:bg-gray-100 transition-colors">
                Try free
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for apps and guides"
                className="w-full bg-[#1a1a1e] border border-white/10 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#2d2d32]">
            <div className="px-5 py-4 space-y-4">
              <a href="#" className="flex items-center gap-3 py-2 hover:opacity-80 transition-opacity">
                <ShoppingBag className="w-5 h-5" />
                <span>Marketplace</span>
              </a>
              <a href="#" className="flex items-center gap-3 py-2 hover:opacity-80 transition-opacity">
                <User className="w-5 h-5" />
                <span>Membership</span>
              </a>
              <a href="#" className="block py-2 hover:opacity-80 transition-opacity">
                Sign in
              </a>
              <button className="w-full bg-white text-[#2d2d32] px-6 py-3 rounded-md hover:bg-gray-100 transition-colors">
                Try free
              </button>
            </div>
          </div>
        )}
      </nav>


    </>
  );
}
