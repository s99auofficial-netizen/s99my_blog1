import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const SportsbookPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sports = [
    {
      name: 'Football',
      icon: 'ri-football-line',
      leagues: 'Premier League, La Liga, Champions League, World Cup',
      markets: '200+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20football%20soccer%20stadium%20with%20bright%20green%20field%20and%20floodlights%20at%20night%2C%20modern%20sports%20arena%20with%20cheering%20crowd%2C%20dynamic%20action%20shot%20of%20football%20match%2C%20vibrant%20green%20and%20white%20color%20scheme%2C%20high%20quality%20sports%20photography&width=400&height=300&seq=sports1&orientation=landscape'
    },
    {
      name: 'Basketball',
      icon: 'ri-basketball-line',
      leagues: 'NBA, EuroLeague, FIBA World Cup',
      markets: '150+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20basketball%20court%20with%20wooden%20floor%20and%20bright%20arena%20lights%2C%20indoor%20sports%20stadium%20with%20spectators%2C%20dynamic%20basketball%20game%20action%2C%20orange%20and%20brown%20color%20tones%2C%20high%20quality%20sports%20photography&width=400&height=300&seq=sports2&orientation=landscape'
    },
    {
      name: 'Tennis',
      icon: 'ri-ping-pong-line',
      leagues: 'Grand Slam, ATP, WTA Tours',
      markets: '100+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20tennis%20court%20with%20blue%20hard%20surface%20and%20white%20lines%2C%20outdoor%20stadium%20with%20crowd%2C%20tennis%20match%20action%20shot%2C%20bright%20blue%20and%20green%20color%20scheme%2C%20high%20quality%20sports%20photography&width=400&height=300&seq=sports3&orientation=landscape'
    },
    {
      name: 'Badminton',
      icon: 'ri-trophy-line',
      leagues: 'BWF World Championships, All England',
      markets: '80+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20badminton%20court%20with%20green%20floor%20and%20white%20lines%2C%20indoor%20sports%20arena%20with%20bright%20lighting%2C%20badminton%20match%20action%2C%20clean%20modern%20sports%20venue%2C%20high%20quality%20sports%20photography&width=400&height=300&seq=sports4&orientation=landscape'
    },
    {
      name: 'E-Sports',
      icon: 'ri-gamepad-line',
      leagues: 'Dota 2, CS:GO, League of Legends',
      markets: '120+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20esports%20gaming%20arena%20with%20large%20screens%20and%20colorful%20LED%20lights%2C%20competitive%20gaming%20tournament%20stage%2C%20modern%20tech%20atmosphere%20with%20purple%20and%20blue%20neon%20lighting%2C%20high%20quality%20event%20photography&width=400&height=300&seq=sports5&orientation=landscape'
    },
    {
      name: 'Horse Racing',
      icon: 'ri-run-line',
      leagues: 'Singapore, Malaysia, Hong Kong Races',
      markets: '60+ Markets',
      image: 'https://readdy.ai/api/search-image?query=professional%20horse%20racing%20track%20with%20horses%20and%20jockeys%20racing%2C%20green%20grass%20field%20and%20brown%20dirt%20track%2C%20exciting%20race%20action%20shot%2C%20bright%20daylight%20outdoor%20setting%2C%20high%20quality%20sports%20photography&width=400&height=300&seq=sports6&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-live-line',
      title: 'Live Betting',
      description: 'Bet on ongoing matches with real-time odds updates and instant settlements'
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Best Odds',
      description: 'Competitive odds across all sports and markets for maximum returns'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Cash Out',
      description: 'Secure your profits or minimize losses with our cash-out feature'
    },
    {
      icon: 'ri-tv-line',
      title: 'Live Streaming',
      description: 'Watch live matches while placing your bets on selected events'
    },
    {
      icon: 'ri-bar-chart-box-line',
      title: 'Statistics',
      description: 'Access detailed stats and analysis to make informed betting decisions'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Betting',
      description: 'Place bets anytime, anywhere with our mobile-optimized platform'
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white font-['Inter']">
      <Navbar scrolled={scrolled} />
      
      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFB800]/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
                Sportsbook Malaysia - Online Sports Betting
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Bet on your favorite sports with the <strong>best odds in Malaysia</strong>. From <strong>football</strong> to <strong>e-sports</strong>, enjoy <strong>live betting</strong>, cash-out options, and comprehensive coverage of major <strong>sporting events</strong> worldwide.
            </p>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Sportsbook Features
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8 hover:border-[#FFB800]/50 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#FFB800]/10 rounded-xl flex items-center justify-center mb-6">
                  <i className={`${feature.icon} text-3xl text-[#FFB800]`}></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Available Sports
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sports.map((sport, index) => (
              <article
                key={index}
                className="group bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl overflow-hidden hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFB800]/20"
              >
                <a
                  href="https://t.ly/S8dn2"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="block cursor-pointer"
                >
                  <div className="w-full h-48 overflow-hidden">
                    <img 
                      src={sport.image}
                      alt={`${sport.name} Betting Malaysia - Online Sports Betting`}
                      title={`Bet on ${sport.name} Online`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-[#FFB800]/10 rounded-lg flex items-center justify-center">
                        <i className={`${sport.icon} text-2xl text-[#FFB800]`}></i>
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#FFB800] transition-colors">
                        {sport.name}
                      </h3>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{sport.leagues}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#FFB800] font-semibold text-sm">{sport.markets}</span>
                      <i className="ri-arrow-right-line text-[#FFB800] text-xl group-hover:translate-x-2 transition-transform"></i>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Betting Guide */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              How to Bet on Sports
            </strong>
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">1. Choose Your Sport</h3>
              <p className="text-gray-300 leading-relaxed">
                Browse through our extensive selection of sports and leagues. From popular sports like football and basketball to niche markets like e-sports and horse racing, we cover it all with competitive odds.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">2. Select Your Market</h3>
              <p className="text-gray-300 leading-relaxed">
                Each match offers multiple betting markets including match winner, over/under, handicap, correct score, and many more. Choose the market that best suits your prediction and betting strategy.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">3. Place Your Bet</h3>
              <p className="text-gray-300 leading-relaxed">
                Enter your stake amount and confirm your bet. You can place single bets or combine multiple selections into accumulators for higher potential returns. All bets are confirmed instantly.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">4. Track and Cash Out</h3>
              <p className="text-gray-300 leading-relaxed">
                Monitor your bets in real-time with live updates. Use our cash-out feature to secure profits early or minimize losses before the match ends. Winnings are credited to your account immediately after settlement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Start Betting Today
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of sports fans betting on their favorite teams and <strong>sporting events</strong>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Bet Now
            </a>
            <a 
              href="/#games"
              className="px-8 py-4 text-base font-bold text-[#FFB800] border-2 border-[#FFB800] rounded-lg hover:bg-[#FFB800]/10 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-arrow-left-line mr-2"></i>
              Back to Games
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SportsbookPage;