const GameCategories = () => {
  const categories = [
    {
      name: 'Slot Games',
      icon: 'https://s99my.com/media/0ef6960ece3864a7f05e5.png',
      description: '500+ premium slot games from MEGA888, EVO888, PGSoft, JILI, Pragmatic Play, and Spadegaming with high RTP and massive jackpots',
      games: '500+ Games',
      link: '/slot-games'
    },
    {
      name: 'Live Casino',
      icon: 'https://s99my.com/media/71271f2ece38677ae1404.png',
      description: 'Real professional dealers, HD streaming, real-time gaming experience with Baccarat, Blackjack, Roulette, and more',
      games: '100+ Tables',
      link: '/live-casino'
    },
    {
      name: 'Sportsbook',
      icon: 'https://s99my.com/media/4c90a3fad77869f521a32.png',
      description: 'Bet on your favorite sports including football, basketball, tennis, and esports with competitive odds and live betting',
      games: 'Live Betting',
      link: '/sportsbook'
    },
    {
      name: 'Arcade Games',
      icon: 'https://s99my.com/media/aa0f79cad77868191b914.png',
      description: 'Exciting fishing games, crash games, and arcade-style entertainment with instant wins and multiplayer action',
      games: '50+ Games',
      link: '/arcade-games'
    },
    {
      name: 'Table Games',
      icon: 'https://s99my.com/media/8d3703cad77864ed73bb4.png',
      description: 'Classic casino table games including Blackjack, Roulette, Baccarat, Poker, and Sic Bo with various betting limits',
      games: '30+ Games',
      link: '/table-games'
    },
    {
      name: 'Lottery',
      icon: 'https://s99my.com/media/8168ce8ad7786ed39f86e.png',
      description: 'Malaysia 4D lottery, Magnum, Sports Toto, Damacai, and instant lottery games with daily draws and big prizes',
      games: 'Daily Draws',
      link: '/lottery'
    }
  ];

  return (
    <section id="games" className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Explore Our Casino Games Collection
            </strong>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Discover <strong>hundreds of exciting casino games</strong> from the world's leading providers. From <strong>slot games</strong> to <strong>live casino</strong>, we have it all.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <a
              key={index}
              href={category.link}
              className="group relative bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8 hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFB800]/20 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB800]/5 rounded-full filter blur-3xl group-hover:bg-[#FFB800]/10 transition-all"></div>
              
              <article className="relative z-10">
                <div className="w-20 h-20 mb-6 flex items-center justify-center">
                  <img 
                    src={category.icon} 
                    alt={`${category.name} Malaysia - S99MY Online Casino`}
                    title={`Play ${category.name} at S99MY`}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#FFB800] transition-colors">
                  <strong>{category.name}</strong>
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-[#FFB800] font-semibold text-sm">
                    {category.games}
                  </span>
                  <i className="ri-arrow-right-line text-[#FFB800] text-xl group-hover:translate-x-2 transition-transform"></i>
                </div>
              </article>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://t.ly/S8dn2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-block px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            aria-label="View all casino games at S99MY"
          >
            <i className="ri-gamepad-fill mr-2"></i>
            View All Games
          </a>
        </div>
      </div>
    </section>
  );
};

export default GameCategories;