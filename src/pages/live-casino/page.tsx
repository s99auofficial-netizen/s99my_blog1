import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const LiveCasinoPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const games = [
    {
      name: 'Live Baccarat',
      description: 'Experience the elegance of Baccarat with professional dealers in real-time',
      tables: '30+ Tables',
      minBet: 'RM 10',
      maxBet: 'RM 50,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20live%20baccarat%20casino%20table%20with%20professional%20dealer%20in%20elegant%20suit%2C%20green%20felt%20table%20with%20cards%20and%20chips%2C%20golden%20lighting%20and%20premium%20casino%20interior%20background%2C%20high-end%20professional%20photography%20style%2C%20cinematic%20quality&width=400&height=300&seq=livecasino1&orientation=landscape'
    },
    {
      name: 'Live Roulette',
      description: 'Watch the wheel spin in HD quality with multiple betting options',
      tables: '20+ Tables',
      minBet: 'RM 5',
      maxBet: 'RM 30,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20live%20roulette%20casino%20table%20with%20spinning%20wheel%20and%20professional%20dealer%2C%20red%20and%20black%20numbers%2C%20betting%20chips%20on%20green%20felt%2C%20golden%20ambient%20lighting%2C%20premium%20casino%20atmosphere%2C%20high-end%20professional%20photography%20style&width=400&height=300&seq=livecasino2&orientation=landscape'
    },
    {
      name: 'Live Blackjack',
      description: 'Beat the dealer in this classic card game with perfect strategy',
      tables: '25+ Tables',
      minBet: 'RM 10',
      maxBet: 'RM 40,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20live%20blackjack%20casino%20table%20with%20professional%20dealer%20dealing%20cards%2C%20green%20felt%20surface%20with%20playing%20cards%20and%20chips%2C%20elegant%20casino%20interior%20with%20warm%20lighting%2C%20high-end%20professional%20photography%20style&width=400&height=300&seq=livecasino3&orientation=landscape'
    },
    {
      name: 'Dragon Tiger',
      description: 'Fast-paced Asian favorite with simple rules and quick rounds',
      tables: '15+ Tables',
      minBet: 'RM 5',
      maxBet: 'RM 25,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20dragon%20tiger%20live%20casino%20table%20with%20asian%20themed%20decorations%2C%20red%20and%20gold%20dragon%20symbols%2C%20professional%20dealer%20with%20cards%2C%20elegant%20casino%20setting%20with%20oriental%20elements%2C%20high-end%20professional%20photography%20style&width=400&height=300&seq=livecasino4&orientation=landscape'
    },
    {
      name: 'Sic Bo',
      description: 'Traditional Chinese dice game with exciting betting possibilities',
      tables: '10+ Tables',
      minBet: 'RM 5',
      maxBet: 'RM 20,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20sic%20bo%20live%20casino%20table%20with%20three%20dice%20in%20transparent%20shaker%2C%20chinese%20betting%20layout%20with%20numbers%20and%20symbols%2C%20professional%20dealer%2C%20red%20and%20gold%20asian%20themed%20casino%20interior%2C%20high-end%20professional%20photography%20style&width=400&height=300&seq=livecasino5&orientation=landscape'
    },
    {
      name: 'Live Poker',
      description: 'Multiple poker variants with professional dealers and players',
      tables: '12+ Tables',
      minBet: 'RM 20',
      maxBet: 'RM 60,000',
      image: 'https://readdy.ai/api/search-image?query=luxury%20live%20poker%20casino%20table%20with%20professional%20dealer%20shuffling%20cards%2C%20green%20felt%20poker%20table%20with%20chips%20and%20cards%2C%20elegant%20casino%20atmosphere%20with%20sophisticated%20lighting%2C%20high-end%20professional%20photography%20style&width=400&height=300&seq=livecasino6&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-live-line',
      title: 'Real-Time Gaming',
      description: 'Experience authentic casino atmosphere with live dealers streaming in HD quality'
    },
    {
      icon: 'ri-user-star-line',
      title: 'Professional Dealers',
      description: 'Trained and certified dealers providing excellent gaming experience'
    },
    {
      icon: 'ri-chat-3-line',
      title: 'Live Chat',
      description: 'Interact with dealers and other players in real-time'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Fair Gaming',
      description: 'All games are monitored and certified for fairness and transparency'
    },
    {
      icon: 'ri-24-hours-line',
      title: '24/7 Available',
      description: 'Play anytime with tables open around the clock'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Compatible',
      description: 'Enjoy live casino games on any device, anywhere'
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
                Live Casino Malaysia - Real Dealers &amp; HD Streaming
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Immerse yourself in the authentic <strong>live casino experience</strong> with <strong>real dealers</strong>, real cards, and real-time action. Play your favorite <strong>table games</strong> streamed in stunning <strong>HD quality</strong> from professional casino studios.
            </p>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Why Choose Our Live Casino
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

      {/* Games */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Available Live Games
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, index) => (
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
                      src={game.image}
                      alt={`${game.name} - Live Casino Malaysia Online`}
                      title={`Play ${game.name} with Real Dealers`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFB800] transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{game.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Tables:</span>
                        <span className="text-[#FFB800] font-semibold">{game.tables}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Min Bet:</span>
                        <span className="text-white font-semibold">{game.minBet}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Max Bet:</span>
                        <span className="text-white font-semibold">{game.maxBet}</span>
                      </div>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Join the Live Action Now
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience the thrill of <strong>real casino gaming</strong> from the comfort of your home
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Play Live Casino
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

export default LiveCasinoPage;