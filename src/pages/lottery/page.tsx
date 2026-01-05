import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';

const LotteryPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const lotteries = [
    {
      name: 'Magnum 4D',
      description: 'Malaysia\'s most popular 4D lottery with draws every Wednesday, Saturday, and Sunday',
      drawDays: 'Wed, Sat, Sun',
      jackpot: 'RM 2,000,000+',
      image: 'https://readdy.ai/api/search-image?query=magnum%204D%20lottery%20balls%20with%20numbers%20in%20transparent%20sphere%2C%20golden%20lottery%20ticket%20with%20four%20digit%20numbers%2C%20red%20and%20gold%20color%20scheme%2C%20malaysian%20lottery%20theme%2C%20professional%20photography%20style&width=400&height=300&seq=lottery1&orientation=landscape'
    },
    {
      name: 'Sports Toto',
      description: 'Win big with Sports Toto 4D, 5D, 6D and Supreme Toto 6/58 games',
      drawDays: 'Wed, Sat, Sun',
      jackpot: 'RM 5,000,000+',
      image: 'https://readdy.ai/api/search-image?query=sports%20toto%20lottery%20with%20colorful%20numbered%20balls%2C%20blue%20and%20white%20lottery%20ticket%20design%2C%20malaysian%20toto%20gaming%20theme%2C%20bright%20studio%20lighting%2C%20professional%20photography%20style&width=400&height=300&seq=lottery2&orientation=landscape'
    },
    {
      name: 'Damacai 1+3D',
      description: 'Classic 1+3D lottery game with multiple prize categories and daily draws',
      drawDays: 'Wed, Sat, Sun',
      jackpot: 'RM 1,500,000+',
      image: 'https://readdy.ai/api/search-image?query=damacai%20lottery%20with%20numbered%20balls%20and%20tickets%2C%20green%20and%20gold%20color%20theme%2C%201%20plus%203D%20lottery%20concept%2C%20malaysian%20gaming%20style%2C%20professional%20photography&width=400&height=300&seq=lottery3&orientation=landscape'
    },
    {
      name: 'Grand Dragon Lotto',
      description: 'Popular 4D lottery with daily draws and attractive prize structures',
      drawDays: 'Daily',
      jackpot: 'RM 1,000,000+',
      image: 'https://readdy.ai/api/search-image?query=grand%20dragon%20lotto%20with%20chinese%20dragon%20elements%2C%20red%20and%20gold%20lottery%20balls%20with%20numbers%2C%20asian%20themed%20lottery%20design%2C%20lucky%20symbols%20and%20coins%2C%20professional%20photography%20style&width=400&height=300&seq=lottery4&orientation=landscape'
    },
    {
      name: 'Sabah 88',
      description: 'Sabah\'s favorite lottery game with special jackpot prizes',
      drawDays: 'Wed, Sat, Sun',
      jackpot: 'RM 800,000+',
      image: 'https://readdy.ai/api/search-image?query=sabah%2088%20lottery%20with%20number%2088%20prominently%20displayed%2C%20colorful%20lottery%20balls%2C%20malaysian%20sabah%20regional%20theme%2C%20bright%20and%20cheerful%20design%2C%20professional%20photography%20style&width=400&height=300&seq=lottery5&orientation=landscape'
    },
    {
      name: 'Instant Lottery',
      description: 'Scratch cards and instant win games with immediate results',
      drawDays: 'Instant',
      jackpot: 'RM 500,000+',
      image: 'https://readdy.ai/api/search-image?query=instant%20lottery%20scratch%20cards%20with%20golden%20coating%20being%20scratched%20off%2C%20winning%20symbols%20revealed%20underneath%2C%20colorful%20ticket%20design%20with%20prize%20amounts%2C%20exciting%20gaming%20atmosphere&width=400&height=300&seq=lottery6&orientation=landscape'
    }
  ];

  const features = [
    {
      icon: 'ri-calendar-check-line',
      title: 'Daily Draws',
      description: 'Multiple lottery draws every day with various games to choose from'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Big Jackpots',
      description: 'Win life-changing amounts with progressive jackpots up to millions'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Online Betting',
      description: 'Place your lottery bets conveniently from your mobile device'
    },
    {
      icon: 'ri-notification-line',
      title: 'Result Alerts',
      description: 'Get instant notifications when draw results are announced'
    },
    {
      icon: 'ri-history-line',
      title: 'Past Results',
      description: 'Access complete history of past draws and winning numbers'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Secure & Licensed',
      description: 'All lottery games are officially licensed and regulated'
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
                Lottery Malaysia - 4D Magnum &amp; Sports Toto
              </strong>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Try your luck with <strong>Malaysia's most popular lottery games</strong>. From <strong>Magnum 4D</strong> to <strong>Sports Toto</strong>, play <strong>official lottery games online</strong> with <strong>daily draws</strong> and <strong>massive jackpots</strong> waiting to be won.
            </p>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Lottery Features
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

      {/* Lotteries */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Available Lottery Games
            </strong>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lotteries.map((lottery, index) => (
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
                      src={lottery.image}
                      alt={`${lottery.name} - Malaysia Lottery Online`}
                      title={`Play ${lottery.name} Lottery Game`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFB800] transition-colors">
                      {lottery.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{lottery.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Draw Days:</span>
                        <span className="text-white font-semibold">{lottery.drawDays}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Jackpot:</span>
                        <span className="text-[#FFB800] font-semibold">{lottery.jackpot}</span>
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
              How to Play Lottery
            </strong>
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">1. Choose Your Lottery</h3>
              <p className="text-gray-300 leading-relaxed">
                Select from our range of official lottery games including Magnum 4D, Sports Toto, Damacai, and more. Each lottery has different draw schedules, prize structures, and jackpot amounts to suit your preferences.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">2. Pick Your Numbers</h3>
              <p className="text-gray-300 leading-relaxed">
                Choose your lucky numbers or use the quick pick option for random selection. For 4D games, select a 4-digit number from 0000 to 9999. You can also play multiple numbers to increase your winning chances.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">3. Select Bet Type</h3>
              <p className="text-gray-300 leading-relaxed">
                Choose your bet type such as Big, Small, 4A, 4B, 4C, 4D, 4E, or 4F depending on the lottery game. Different bet types offer different prize amounts and winning probabilities. Set your bet amount per number.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#FFB800] mb-4">4. Wait for Results</h3>
              <p className="text-gray-300 leading-relaxed">
                After placing your bet, wait for the official draw results. You'll receive instant notifications if you win. Check the results page for complete prize breakdowns and winning numbers. Prizes are credited automatically to your account.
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
              Play Lottery Today
            </strong>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Your <strong>lucky numbers</strong> could win you <strong>millions</strong> in the next draw
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://t.ly/S8dn2"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Buy Tickets Now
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

export default LotteryPage;