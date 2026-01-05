import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const ArcadeGamesPage = () => {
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
      name: 'Fishing Games',
      description: 'Shoot and catch fish to win big prizes in these exciting underwater adventures',
      popular: 'Ocean King, Fishing God, Happy Fishing',
      maxWin: 'RM 100,000',
      image: 'https://readdy.ai/api/search-image?query=colorful%20underwater%20fishing%20arcade%20game%20with%20tropical%20fish%20swimming%2C%20coral%20reefs%20and%20treasure%20chests%2C%20bright%20blue%20ocean%20background%20with%20golden%20coins%2C%20vibrant%20gaming%20interface%20with%20shooting%20mechanics%2C%20professional%20digital%20illustration%20style&width=400&height=300&seq=arcade1&orientation=landscape'
    },
    {
      name: 'Crash Games',
      description: 'Watch the multiplier rise and cash out before it crashes for instant wins',
      popular: 'Aviator, JetX, Spaceman',
      maxWin: 'RM 50,000',
      image: 'https://readdy.ai/api/search-image?query=futuristic%20crash%20game%20with%20rocket%20or%20airplane%20flying%20upward%2C%20rising%20multiplier%20numbers%20and%20graph%20chart%2C%20space%20theme%20with%20stars%20and%20planets%2C%20blue%20and%20purple%20gradient%20background%2C%20modern%20gaming%20interface%20design&width=400&height=300&seq=arcade2&orientation=landscape'
    },
    {
      name: 'Mines',
      description: 'Reveal tiles and avoid mines to multiply your winnings in this strategic game',
      popular: 'Mines, Minesweeper Pro',
      maxWin: 'RM 30,000',
      image: 'https://readdy.ai/api/search-image?query=mines%20game%20grid%20with%20hidden%20tiles%20and%20bomb%20symbols%2C%20green%20and%20red%20indicators%2C%20strategic%20puzzle%20game%20interface%2C%20dark%20background%20with%20glowing%20elements%2C%20modern%20minimalist%20gaming%20design%20style&width=400&height=300&seq=arcade3&orientation=landscape'
    },
    {
      name: 'Plinko',
      description: 'Drop the ball and watch it bounce through pegs to land on multiplier prizes',
      popular: 'Plinko Master, Lucky Drop',
      maxWin: 'RM 40,000',
      image: 'https://readdy.ai/api/search-image?query=colorful%20plinko%20game%20board%20with%20pegs%20and%20bouncing%20balls%2C%20multiplier%20slots%20at%20bottom%20with%20prize%20values%2C%20rainbow%20gradient%20background%2C%20arcade%20style%20gaming%20interface%20with%20bright%20colors&width=400&height=300&seq=arcade4&orientation=landscape'
    },
    {
      name: 'Wheel Games',
      description: 'Spin the wheel of fortune and win instant cash prizes and multipliers',
      popular: 'Mega Wheel, Dream Catcher',
      maxWin: 'RM 80,000',
      image: 'https://readdy.ai/api/search-image?query=large%20colorful%20fortune%20wheel%20with%20prize%20segments%20and%20multipliers%2C%20golden%20frame%20and%20decorative%20elements%2C%20bright%20studio%20lighting%20with%20sparkles%2C%20professional%20game%20show%20style%20presentation&width=400&height=300&seq=arcade5&orientation=landscape'
    },
    {
      name: 'Dice Games',
      description: 'Roll the dice and predict outcomes for quick wins and exciting gameplay',
      popular: 'Dice Duel, Lucky Dice',
      maxWin: 'RM 25,000',
      image: 'https://readdy.ai/api/search-image?query=3D%20dice%20rolling%20on%20gaming%20table%20with%20numbers%20and%20betting%20options%2C%20red%20and%20white%20dice%20with%20black%20dots%2C%20green%20felt%20surface%2C%20casino%20style%20lighting%20and%20atmosphere&width=400&height=300&seq=arcade6&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-flashlight-line',
      title: 'Instant Results',
      description: 'Fast-paced gameplay with immediate outcomes and quick rounds'
    },
    {
      icon: 'ri-gamepad-line',
      title: 'Easy to Play',
      description: 'Simple mechanics that anyone can learn in seconds'
    },
    {
      icon: 'ri-trophy-line',
      title: 'Big Multipliers',
      description: 'Win up to 1000x your bet with lucky shots and strategic plays'
    },
    {
      icon: 'ri-group-line',
      title: 'Multiplayer Fun',
      description: 'Compete with other players in real-time for top prizes'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Low Entry Bets',
      description: 'Start playing from as low as RM 1 per round'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Optimized',
      description: 'Perfect touch controls for mobile gaming on the go'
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
                Arcade Games Malaysia - Fishing &amp; Crash Games
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Dive into action-packed <strong>arcade games</strong> with <strong>instant wins</strong> and exciting gameplay. From <strong>fishing adventures</strong> to <strong>crash games</strong>, enjoy fast-paced entertainment with <strong>massive winning potential</strong>.
            </p>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Arcade Features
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
              Popular Arcade Games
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
                      alt={`${game.name} - Arcade Game Malaysia Online`}
                      title={`Play ${game.name} Arcade Game`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFB800] transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{game.description}</p>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-400">Popular: </span>
                        <span className="text-white">{game.popular}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Max Win:</span>
                        <span className="text-[#FFB800] font-semibold">{game.maxWin}</span>
                      </div>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to Play */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Getting Started with Arcade Games
            </strong>
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">1. Select Your Game</h3>
              <p className="text-gray-300 leading-relaxed">
                Choose from our collection of exciting arcade games. Each game has unique mechanics and winning strategies. Try different games to find your favorites and master their gameplay.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">2. Place Your Bet</h3>
              <p className="text-gray-300 leading-relaxed">
                Set your bet amount before starting each round. Most arcade games allow flexible betting from RM 1 to RM 1,000 per round. Adjust your stakes based on your budget and risk tolerance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">3. Play and Win</h3>
              <p className="text-gray-300 leading-relaxed">
                Follow the game mechanics to play. Whether shooting fish, timing your cash-out, or making strategic choices, each game offers unique excitement. Win multipliers and prizes based on your performance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">4. Collect Winnings</h3>
              <p className="text-gray-300 leading-relaxed">
                Winnings are credited instantly to your account after each round. You can continue playing or withdraw your profits anytime. Track your performance and adjust your strategy for better results.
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
              Start Playing Arcade Games
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience <strong>fast-paced action</strong> and <strong>instant wins</strong> with our arcade collection
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Play Now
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

export default ArcadeGamesPage;