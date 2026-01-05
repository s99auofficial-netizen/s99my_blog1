import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const TableGamesPage = () => {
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
      name: 'Blackjack',
      description: 'Beat the dealer by getting as close to 21 as possible without going over',
      variants: 'Classic, European, Atlantic City',
      rtp: '99.5%',
      image: 'https://readdy.ai/api/search-image?query=elegant%20blackjack%20table%20with%20playing%20cards%20showing%2021%2C%20poker%20chips%20stacked%20neatly%2C%20green%20felt%20surface%20with%20betting%20circles%2C%20casino%20atmosphere%20with%20warm%20golden%20lighting%2C%20professional%20gaming%20photography%20style&width=400&height=300&seq=table1&orientation=landscape'
    },
    {
      name: 'Roulette',
      description: 'Place your bets and watch the wheel spin for exciting winning possibilities',
      variants: 'European, American, French',
      rtp: '97.3%',
      image: 'https://readdy.ai/api/search-image?query=luxury%20roulette%20wheel%20with%20red%20and%20black%20numbers%2C%20white%20ball%20on%20spinning%20wheel%2C%20green%20betting%20table%20with%20number%20layout%2C%20elegant%20casino%20setting%20with%20sophisticated%20lighting&width=400&height=300&seq=table2&orientation=landscape'
    },
    {
      name: 'Baccarat',
      description: 'Classic card game of chance with simple rules and elegant gameplay',
      variants: 'Punto Banco, Chemin de Fer',
      rtp: '98.9%',
      image: 'https://readdy.ai/api/search-image?query=sophisticated%20baccarat%20table%20with%20playing%20cards%20and%20chips%2C%20green%20felt%20with%20player%20banker%20tie%20betting%20areas%2C%20luxury%20casino%20interior%20with%20golden%20accents%2C%20high-end%20gaming%20atmosphere&width=400&height=300&seq=table3&orientation=landscape'
    },
    {
      name: 'Poker',
      description: 'Test your skills in various poker variants with strategic gameplay',
      variants: 'Texas Hold\'em, Caribbean Stud, Three Card',
      rtp: '98.5%',
      image: 'https://readdy.ai/api/search-image?query=professional%20poker%20table%20with%20royal%20flush%20cards%20displayed%2C%20colorful%20poker%20chips%20arranged%20in%20stacks%2C%20green%20felt%20surface%2C%20casino%20card%20room%20atmosphere%20with%20focused%20lighting&width=400&height=300&seq=table4&orientation=landscape'
    },
    {
      name: 'Craps',
      description: 'Roll the dice and bet on outcomes in this exciting table game',
      variants: 'Standard Craps, Simplified Craps',
      rtp: '98.6%',
      image: 'https://readdy.ai/api/search-image?query=craps%20table%20with%20red%20dice%20rolling%2C%20complex%20betting%20layout%20with%20numbers%20and%20odds%2C%20green%20felt%20surface%20with%20multiple%20betting%20areas%2C%20energetic%20casino%20atmosphere%20with%20bright%20lighting&width=400&height=300&seq=table5&orientation=landscape'
    },
    {
      name: 'Sic Bo',
      description: 'Ancient Chinese dice game with multiple betting options and payouts',
      variants: 'Traditional, Super Sic Bo',
      rtp: '97.2%',
      image: 'https://readdy.ai/api/search-image?query=sic%20bo%20table%20with%20three%20dice%20in%20transparent%20shaker%2C%20chinese%20betting%20layout%20with%20symbols%20and%20numbers%2C%20red%20and%20gold%20asian%20themed%20design%2C%20traditional%20casino%20setting&width=400&height=300&seq=table6&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-percent-line',
      title: 'High RTP',
      description: 'Industry-leading return to player rates up to 99.5% on select games'
    },
    {
      icon: 'ri-brain-line',
      title: 'Skill-Based',
      description: 'Use strategy and skill to improve your winning chances'
    },
    {
      icon: 'ri-book-open-line',
      title: 'Game Rules',
      description: 'Detailed rules and strategies available for all games'
    },
    {
      icon: 'ri-timer-line',
      title: 'No Time Pressure',
      description: 'Take your time to make decisions without rush'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Flexible Limits',
      description: 'Wide betting range from RM 5 to RM 50,000 per hand'
    },
    {
      icon: 'ri-bar-chart-line',
      title: 'Statistics',
      description: 'Track game history and statistics to inform your strategy'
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
                Table Games Malaysia - Blackjack &amp; Roulette
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Master classic <strong>casino table games</strong> with the <strong>best odds</strong> and <strong>highest RTP rates</strong>. From <strong>Blackjack</strong> to <strong>Roulette</strong>, enjoy strategic gameplay with professional-grade gaming experience.
            </p>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Table Game Features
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
              Available Table Games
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
                      alt={`${game.name} - Table Game Malaysia Online`}
                      title={`Play ${game.name} Table Game`}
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
                        <span className="text-gray-400">Variants: </span>
                        <span className="text-white">{game.variants}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">RTP:</span>
                        <span className="text-[#FFB800] font-semibold">{game.rtp}</span>
                      </div>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy Guide */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Winning Strategies
            </strong>
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">1. Learn the Rules</h3>
              <p className="text-gray-300 leading-relaxed">
                Before playing any table game, thoroughly understand the rules, betting options, and payout structures. Each game has optimal strategies that can significantly improve your winning chances when applied correctly.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">2. Manage Your Bankroll</h3>
              <p className="text-gray-300 leading-relaxed">
                Set a budget before you start playing and stick to it. Divide your bankroll into smaller sessions and never chase losses. Good bankroll management is essential for long-term success in table games.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">3. Use Basic Strategy</h3>
              <p className="text-gray-300 leading-relaxed">
                For games like Blackjack, using basic strategy charts can reduce the house edge to less than 1%. Study and practice these strategies to make mathematically optimal decisions in every situation.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">4. Know When to Stop</h3>
              <p className="text-gray-300 leading-relaxed">
                Set win and loss limits for each session. If you reach your win goal, consider taking a break. If you hit your loss limit, stop playing and come back another day with a fresh mindset.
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
              Play Table Games Now
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience <strong>classic casino gaming</strong> with the <strong>best odds</strong> and <strong>highest payouts</strong>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Start Playing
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

export default TableGamesPage;