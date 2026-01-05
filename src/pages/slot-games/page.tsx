import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const SlotGamesPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const providers = [
    {
      name: 'MEGA888',
      description: 'The most popular slot game provider in Malaysia with over 100 exciting games',
      games: '100+ Games',
      features: ['High RTP', 'Progressive Jackpots', 'Mobile Optimized']
    },
    {
      name: 'EVO888',
      description: 'Premium slot games with stunning graphics and massive winning potential',
      games: '80+ Games',
      features: ['HD Graphics', 'Bonus Rounds', 'Free Spins']
    },
    {
      name: 'PGSoft',
      description: 'Innovative slot games with unique themes and engaging gameplay',
      games: '120+ Games',
      features: ['3D Animation', 'Multipliers', 'Buy Feature']
    },
    {
      name: 'JILI',
      description: 'Fast-paced slot games with exciting bonus features and big wins',
      games: '90+ Games',
      features: ['Quick Spin', 'Mega Wins', 'Daily Tournaments']
    },
    {
      name: 'Pragmatic Play',
      description: 'World-class slot games with proven fairness and entertainment',
      games: '150+ Games',
      features: ['Certified Fair', 'Bonus Buy', 'Megaways']
    },
    {
      name: 'Spadegaming',
      description: 'Asian-themed slot games with cultural elements and big payouts',
      games: '70+ Games',
      features: ['Asian Themes', 'Wild Symbols', 'Scatter Pays']
    }
  ];

  const popularGames = [
    {
      name: 'Great Blue',
      provider: 'MEGA888',
      rtp: '96.5%',
      maxWin: 'RM 50,000',
      image: 'https://readdy.ai/api/search-image?query=underwater%20ocean%20themed%20slot%20game%20machine%20with%20blue%20dolphins%20tropical%20fish%20coral%20reefs%20and%20treasure%20chests%2C%20vibrant%20blue%20gradient%20background%2C%20casino%20gaming%20interface%20with%20reels%20and%20symbols%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame1&orientation=landscape'
    },
    {
      name: 'Highway Kings',
      provider: 'EVO888',
      rtp: '97.1%',
      maxWin: 'RM 80,000',
      image: 'https://readdy.ai/api/search-image?query=highway%20road%20trip%20themed%20slot%20game%20with%20big%20trucks%20semi%20trailers%20and%20american%20roads%2C%20sunset%20orange%20and%20yellow%20gradient%20background%2C%20casino%20gaming%20interface%20with%20spinning%20reels%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame2&orientation=landscape'
    },
    {
      name: 'Fortune Tiger',
      provider: 'PGSoft',
      rtp: '96.8%',
      maxWin: 'RM 100,000',
      image: 'https://readdy.ai/api/search-image?query=chinese%20fortune%20tiger%20themed%20slot%20game%20with%20golden%20tigers%20red%20lanterns%20and%20prosperity%20symbols%2C%20red%20and%20gold%20gradient%20background%2C%20casino%20gaming%20interface%20with%20animated%20reels%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame3&orientation=landscape'
    },
    {
      name: 'Golden Empire',
      provider: 'JILI',
      rtp: '96.3%',
      maxWin: 'RM 60,000',
      image: 'https://readdy.ai/api/search-image?query=ancient%20golden%20empire%20themed%20slot%20game%20with%20gold%20coins%20treasure%20chests%20and%20royal%20crowns%2C%20golden%20yellow%20gradient%20background%2C%20casino%20gaming%20interface%20with%20glowing%20reels%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame4&orientation=landscape'
    },
    {
      name: 'Sweet Bonanza',
      provider: 'Pragmatic Play',
      rtp: '96.5%',
      maxWin: 'RM 120,000',
      image: 'https://readdy.ai/api/search-image?query=sweet%20candy%20themed%20slot%20game%20with%20colorful%20lollipops%20fruits%20and%20candies%2C%20pastel%20rainbow%20gradient%20background%2C%20casino%20gaming%20interface%20with%20tumbling%20reels%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame5&orientation=landscape'
    },
    {
      name: 'Caishen Wealth',
      provider: 'Spadegaming',
      rtp: '96.7%',
      maxWin: 'RM 70,000',
      image: 'https://readdy.ai/api/search-image?query=chinese%20god%20of%20wealth%20caishen%20themed%20slot%20game%20with%20gold%20ingots%20lucky%20coins%20and%20prosperity%20symbols%2C%20red%20and%20gold%20gradient%20background%2C%20casino%20gaming%20interface%20with%20traditional%20chinese%20elements%2C%20professional%20digital%20illustration%20style%2C%20high%20quality%203D%20rendering&width=400&height=300&seq=slotgame6&orientation=landscape'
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
                Slot Games Malaysia - 500+ Online Slot Games
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience the thrill of spinning the reels with over <strong>500+ premium slot games</strong> from the world's leading providers. From classic fruit machines to modern video slots with stunning graphics and <strong>massive jackpots</strong>.
            </p>
          </div>
        </div>
      </header>

      {/* Game Providers */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Top Slot Providers
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider, index) => (
              <article 
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8 hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFB800]/20"
              >
                <h3 className="text-2xl font-bold text-[#FFB800] mb-3">{provider.name}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{provider.description}</p>
                <div className="text-white font-semibold mb-4">{provider.games}</div>
                <div className="flex flex-wrap gap-2">
                  {provider.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-[#FFB800]/10 border border-[#FFB800]/30 rounded-full text-[#FFB800] text-xs font-semibold"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Games */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Popular Slot Games
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularGames.map((game, index) => (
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
                      alt={`${game.name} - ${game.provider} Slot Game Malaysia`}
                      title={`Play ${game.name} Online Slot Game`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFB800] transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">{game.provider}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-400">RTP: </span>
                        <span className="text-[#FFB800] font-semibold">{game.rtp}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Max Win: </span>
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
              How to Play Slot Games
            </strong>
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">1. Choose Your Game</h3>
              <p className="text-gray-300 leading-relaxed">
                Browse through our extensive collection of 500+ slot games. Each game has different themes, features, and payout structures. Check the RTP (Return to Player) percentage and volatility to find games that match your playing style.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">2. Set Your Bet</h3>
              <p className="text-gray-300 leading-relaxed">
                Adjust your bet size according to your budget. Most slots allow you to change the coin value and number of paylines. Start with smaller bets to familiarize yourself with the game mechanics before increasing your stakes.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">3. Spin the Reels</h3>
              <p className="text-gray-300 leading-relaxed">
                Click the spin button to start the game. The reels will spin and stop randomly. If matching symbols line up on active paylines, you win! Look out for special symbols like Wilds, Scatters, and Bonus symbols that trigger extra features.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">4. Trigger Bonus Features</h3>
              <p className="text-gray-300 leading-relaxed">
                Many slot games offer exciting bonus rounds, free spins, and multipliers. These features can significantly boost your winnings. Read the game's paytable to understand how to trigger these special features and maximize your winning potential.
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
              Ready to Spin and Win?
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of players enjoying the <strong>best slot games in Malaysia</strong>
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

export default SlotGamesPage;