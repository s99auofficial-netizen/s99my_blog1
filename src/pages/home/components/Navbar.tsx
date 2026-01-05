import { useState } from 'react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar = ({ scrolled }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="/" className="flex items-center" aria-label="S99MY Home">
              <img 
                src="https://s99my.com/media/dc69a52c85856892d5deb.png" 
                alt="S99MY - Premier Online Casino Malaysia" 
                title="S99MY Online Casino Platform"
                className="h-12 w-auto"
              />
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              Home
            </a>
            <a href="#games" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              Games
            </a>
            <a href="#promotions" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              Promotions
            </a>
            <a href="#testimonials" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              Testimonials
            </a>
            <a href="#how-to-play" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              How to Play
            </a>
            <a href="#faq" className="text-sm font-medium text-white hover:text-[#FFB800] transition-colors whitespace-nowrap cursor-pointer">
              FAQ
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <a
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-5 py-2.5 text-sm font-semibold text-white border-2 border-[#FFB800] rounded-lg hover:bg-[#FFB800]/10 transition-all whitespace-nowrap cursor-pointer"
            >
              Login
            </a>
            <a
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-5 py-2.5 text-sm font-semibold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-lg hover:shadow-[#FFB800]/50 transition-all whitespace-nowrap cursor-pointer"
            >
              Register
            </a>
          </div>

          <button 
            className="md:hidden text-white cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-md border-t border-[#FFB800]/20">
          <div className="px-4 py-6 space-y-4">
            <a href="#home" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              Home
            </a>
            <a href="#games" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              Games
            </a>
            <a href="#promotions" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              Promotions
            </a>
            <a href="#testimonials" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              Testimonials
            </a>
            <a href="#how-to-play" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              How to Play
            </a>
            <a href="#faq" className="block text-sm font-medium text-white hover:text-[#FFB800] transition-colors cursor-pointer">
              FAQ
            </a>
            <div className="pt-4 space-y-3">
              <a
                href="https://t.ly/S8dn2"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="block w-full px-5 py-2.5 text-sm font-semibold text-white border-2 border-[#FFB800] rounded-lg hover:bg-[#FFB800]/10 transition-all whitespace-nowrap cursor-pointer text-center"
              >
                Login
              </a>
              <a
                href="https://t.ly/S8dn2"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="block w-full px-5 py-2.5 text-sm font-semibold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-lg hover:shadow-[#FFB800]/50 transition-all whitespace-nowrap cursor-pointer text-center"
              >
                Register
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;