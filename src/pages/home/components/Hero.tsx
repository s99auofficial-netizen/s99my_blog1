const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://readdy.ai/api/search-image?query=luxury%20modern%20casino%20gaming%20environment%20with%20golden%20lights%20and%20elegant%20dark%20atmosphere%2C%20abstract%20digital%20technology%20background%20with%20glowing%20particles%20and%20bokeh%20effects%2C%20premium%20entertainment%20venue%20ambiance%2C%20sophisticated%20black%20and%20gold%20color%20scheme%2C%20high-end%20professional%20photography%20style%2C%20cinematic%20lighting%20with%20depth&width=1920&height=1080&seq=hero-bg-main&orientation=landscape"
          alt="S99MY Online Casino Malaysia - Premium Gaming Platform with Slot Games and Live Casino"
          title="S99MY - Best Online Casino Malaysia 2025"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <strong className="bg-gradient-to-r from-[#FFB800] via-[#D4AF37] to-[#FFB800] bg-clip-text text-transparent">
            S99MY - Malaysia's #1 Premier Online Casino Platform
          </strong>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          Experience the ultimate <strong>online casino Malaysia</strong> with <strong>500+ slot games</strong> from <strong>MEGA888</strong>, <strong>EVO888</strong>, <strong>PGSoft</strong>, <strong>JILI</strong>. Enjoy <strong>live casino</strong>, <strong>sportsbook</strong>, and <strong>lottery</strong> with instant <strong>AUTO Ewallet deposits</strong> via <strong>TouchnGo</strong>, <strong>GrabPay</strong>, <strong>ShopeePay</strong>, and <strong>DuitNow</strong>. Minimum deposit only <strong>RM10</strong>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="https://t.ly/S8dn2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="px-8 py-4 text-lg font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            aria-label="Start playing at S99MY online casino"
          >
            <i className="ri-play-circle-fill mr-2"></i>
            Start Playing Now
          </a>
          <a 
            href="https://t.ly/S8dn2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="px-8 py-4 text-lg font-bold text-[#FFB800] border-2 border-[#FFB800] rounded-lg hover:bg-[#FFB800]/10 transition-all whitespace-nowrap cursor-pointer"
            aria-label="Claim free bonus at S99MY"
          >
            <i className="ri-gift-line mr-2"></i>
            Claim Free Bonus
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="bg-black/40 backdrop-blur-sm border border-[#FFB800]/30 rounded-xl p-6">
            <div className="text-3xl font-bold text-[#FFB800] mb-2">500+</div>
            <div className="text-sm text-gray-300"><strong>Slot Games</strong></div>
          </div>
          <div className="bg-black/40 backdrop-blur-sm border border-[#FFB800]/30 rounded-xl p-6">
            <div className="text-3xl font-bold text-[#FFB800] mb-2">100+</div>
            <div className="text-sm text-gray-300"><strong>Live Casino Tables</strong></div>
          </div>
          <div className="bg-black/40 backdrop-blur-sm border border-[#FFB800]/30 rounded-xl p-6">
            <div className="text-3xl font-bold text-[#FFB800] mb-2">24/7</div>
            <div className="text-sm text-gray-300"><strong>Customer Support</strong></div>
          </div>
          <div className="bg-black/40 backdrop-blur-sm border border-[#FFB800]/30 rounded-xl p-6">
            <div className="text-3xl font-bold text-[#FFB800] mb-2">RM10</div>
            <div className="text-sm text-gray-300"><strong>Min Deposit</strong></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#games" className="text-[#FFB800] cursor-pointer" aria-label="Scroll to games section">
          <i className="ri-arrow-down-line text-4xl"></i>
        </a>
      </div>
    </section>
  );
};

export default Hero;