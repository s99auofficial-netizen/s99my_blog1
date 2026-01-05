import { useState } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ahmad Rizal',
      location: 'Kuala Lumpur',
      rating: 5,
      date: '2 days ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20malaysian%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20friendly%20smile%20business%20casual%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial001&orientation=squarish',
      comment: 'S99MY is the best online casino platform I\'ve ever used! The withdrawal process is incredibly fast - I received my winnings in less than 5 minutes. The game selection is amazing, especially MEGA888 and PGSoft slots. Customer service is always responsive and helpful. Highly recommended!',
      game: 'MEGA888',
      winAmount: 'RM 8,500'
    },
    {
      name: 'Siti Nurhaliza',
      location: 'Penang',
      rating: 5,
      date: '5 days ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20malaysian%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20warm%20smile%20elegant%20business%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial002&orientation=squarish',
      comment: 'I\'ve been playing on S99MY for 6 months now and I\'m extremely satisfied. The live casino games are top-notch with professional dealers. I won RM 12,000 playing live baccarat last week and the payout was instant! The welcome bonus was generous and the daily check-in rewards keep me coming back.',
      game: 'Live Baccarat',
      winAmount: 'RM 12,000'
    },
    {
      name: 'Tan Wei Ming',
      location: 'Johor Bahru',
      rating: 5,
      date: '1 week ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20chinese%20malaysian%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20confident%20smile%20smart%20casual%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial003&orientation=squarish',
      comment: 'Outstanding platform! The sportsbook section is fantastic with competitive odds and live betting options. I\'ve been betting on football matches and the experience is seamless. The mobile app works perfectly and I can place bets anywhere. Customer support team is very professional and solved my queries quickly.',
      game: 'Sportsbook',
      winAmount: 'RM 6,800'
    },
    {
      name: 'Priya Devi',
      location: 'Ipoh',
      rating: 5,
      date: '1 week ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20indian%20malaysian%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20genuine%20smile%20modern%20business%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial004&orientation=squarish',
      comment: 'S99MY has changed my gaming experience completely! The slot games are so much fun and the RTP rates are excellent. I particularly love JILI and Pragmatic Play slots. Won RM 15,000 on Gates of Olympus last month! The platform is secure, reliable, and the bonuses are very attractive.',
      game: 'Pragmatic Play Slots',
      winAmount: 'RM 15,000'
    },
    {
      name: 'Lee Chong Wei',
      location: 'Melaka',
      rating: 5,
      date: '2 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20asian%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20friendly%20expression%20casual%20business%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial005&orientation=squarish',
      comment: 'Best online casino in Malaysia! I\'ve tried many platforms but S99MY stands out with its user-friendly interface and fast transactions. The fishing games in the arcade section are addictive and profitable. Customer service responds within minutes via WhatsApp. Very trustworthy platform!',
      game: 'Fishing Games',
      winAmount: 'RM 4,200'
    },
    {
      name: 'Nurul Aina',
      location: 'Selangor',
      rating: 5,
      date: '2 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20malay%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20pleasant%20smile%20contemporary%20business%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial006&orientation=squarish',
      comment: 'I love S99MY! The lottery section is amazing - I play Magnum 4D and Sports Toto regularly. The interface is clean and easy to navigate. I won RM 20,000 in the lucky draw promotion last month! The referral program is also great - I earned extra bonuses by inviting my friends.',
      game: 'Magnum 4D',
      winAmount: 'RM 20,000'
    },
    {
      name: 'David Lim',
      location: 'Petaling Jaya',
      rating: 5,
      date: '3 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20young%20asian%20businessman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20confident%20expression%20modern%20business%20casual%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial007&orientation=squarish',
      comment: 'Been using S99MY for almost a year now. The platform is incredibly stable and never crashes during important games. I mainly play EVO888 and the graphics are stunning. Withdrawal is super fast - usually within 3 minutes! The VIP program rewards are generous too.',
      game: 'EVO888',
      winAmount: 'RM 9,300'
    },
    {
      name: 'Fatimah Zahra',
      location: 'Kota Kinabalu',
      rating: 5,
      date: '3 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20muslim%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20warm%20friendly%20smile%20elegant%20modern%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial008&orientation=squarish',
      comment: 'S99MY is my go-to platform for online gaming. The live roulette games are fantastic with real dealers and HD quality streaming. I appreciate the transparent RTP rates and fair gameplay. Won RM 7,500 last week and the money was in my account immediately. Excellent service!',
      game: 'Live Roulette',
      winAmount: 'RM 7,500'
    },
    {
      name: 'Wong Kar Wai',
      location: 'Kuching',
      rating: 5,
      date: '1 month ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20middle%20aged%20asian%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20genuine%20smile%20smart%20business%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial009&orientation=squarish',
      comment: 'Fantastic experience with S99MY! The Spadegaming slots are my favorite - great graphics and exciting bonus rounds. I\'ve won consistently over the past few months. The platform is very secure with SSL encryption. Customer support is available 24/7 and always helpful.',
      game: 'Spadegaming Slots',
      winAmount: 'RM 11,200'
    },
    {
      name: 'Aisha Rahman',
      location: 'Shah Alam',
      rating: 5,
      date: '1 month ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20young%20malaysian%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20bright%20smile%20contemporary%20professional%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial010&orientation=squarish',
      comment: 'I started with S99MY three months ago and it\'s been amazing! The welcome bonus gave me a great start. I love the variety of games available - from slots to live casino to sports betting. The mobile version works flawlessly. Highly recommend to anyone looking for a reliable platform!',
      game: 'JILI Slots',
      winAmount: 'RM 5,600'
    },
    {
      name: 'Kumar Selvam',
      location: 'Klang',
      rating: 5,
      date: '1 month ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20indian%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20confident%20friendly%20smile%20business%20casual%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial011&orientation=squarish',
      comment: 'S99MY offers the best odds for sports betting in Malaysia! I\'ve been betting on cricket and football matches with great success. The live betting feature is smooth and the cash-out option is very useful. Won RM 13,800 during the World Cup season. Absolutely satisfied!',
      game: 'Sports Betting',
      winAmount: 'RM 13,800'
    },
    {
      name: 'Lim Mei Ling',
      location: 'Georgetown',
      rating: 5,
      date: '5 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20chinese%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20elegant%20smile%20sophisticated%20business%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial012&orientation=squarish',
      comment: 'The best thing about S99MY is the security and reliability. I feel safe depositing and playing here. The live blackjack tables are professional and fair. I\'ve had multiple wins and every withdrawal was processed instantly. The loyalty rewards program is also very rewarding!',
      game: 'Live Blackjack',
      winAmount: 'RM 8,900'
    },
    {
      name: 'Mohd Hafiz',
      location: 'Alor Setar',
      rating: 5,
      date: '5 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20malay%20man%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20approachable%20smile%20modern%20casual%20business%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial013&orientation=squarish',
      comment: 'I\'ve tried several online casinos but S99MY is by far the best. The game loading speed is fast, no lag at all. I mainly play fishing games and crash games in the arcade section. Very entertaining and profitable! Customer service via Telegram is super responsive.',
      game: 'Arcade Games',
      winAmount: 'RM 6,400'
    },
    {
      name: 'Rachel Tan',
      location: 'Subang Jaya',
      rating: 5,
      date: '6 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20young%20asian%20woman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20cheerful%20smile%20trendy%20business%20casual%20attire%20high%20quality%20headshot&width=120&height=120&seq=testimonial014&orientation=squarish',
      comment: 'S99MY has exceeded all my expectations! The platform is beautifully designed and very easy to use. I love playing PGSoft slots - the animations are incredible. Won RM 18,500 on Fortune Tiger! The daily check-in bonuses and promotions are very generous. Five stars!',
      game: 'PGSoft Slots',
      winAmount: 'RM 18,500'
    },
    {
      name: 'Raj Kumar',
      location: 'Butterworth',
      rating: 5,
      date: '6 weeks ago',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20indian%20businessman%20portrait%20with%20clean%20simple%20white%20background%20studio%20lighting%20professional%20smile%20formal%20business%20attire%20high%20quality%20headshot%20photography&width=120&height=120&seq=testimonial015&orientation=squarish',
      comment: 'Outstanding platform with excellent game variety! I particularly enjoy the table games section - poker, baccarat, and roulette. The RTP rates are transparent and fair. Withdrawal process is the fastest I\'ve experienced - usually under 2 minutes! S99MY is definitely the most trustworthy platform.',
      game: 'Table Games',
      winAmount: 'RM 10,700'
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFB800]/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              What Our Players Say
            </strong>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied players who trust S99MY for their gaming experience
          </p>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/30 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="absolute top-8 left-8 text-[#FFB800]/20">
              <i className="ri-double-quotes-l text-6xl"></i>
            </div>
            
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                <div className="w-24 h-24 flex items-center justify-center flex-shrink-0">
                  <img 
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full rounded-full object-cover border-4 border-[#FFB800]/30"
                  />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {testimonials[activeIndex].name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">
                    <i className="ri-map-pin-line mr-1"></i>
                    {testimonials[activeIndex].location}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1 mb-2">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <i key={i} className="ri-star-fill text-[#FFB800] text-lg"></i>
                    ))}
                  </div>
                  <p className="text-gray-500 text-xs">
                    {testimonials[activeIndex].date}
                  </p>
                </div>

                <div className="flex flex-col gap-2 text-center">
                  <div className="bg-[#FFB800]/10 border border-[#FFB800]/30 rounded-lg px-4 py-2">
                    <p className="text-xs text-gray-400 mb-1">Won on</p>
                    <p className="text-sm font-bold text-[#FFB800]">{testimonials[activeIndex].game}</p>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-2">
                    <p className="text-xs text-gray-400 mb-1">Amount</p>
                    <p className="text-sm font-bold text-green-400">{testimonials[activeIndex].winAmount}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-6">
                {testimonials[activeIndex].comment}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <i className="ri-checkbox-circle-fill text-green-500 text-xl"></i>
                  <span className="text-sm text-gray-400">Verified Player</span>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={prevTestimonial}
                    className="w-10 h-10 flex items-center justify-center bg-[#FFB800]/10 hover:bg-[#FFB800]/20 border border-[#FFB800]/30 rounded-full transition-all cursor-pointer"
                  >
                    <i className="ri-arrow-left-s-line text-[#FFB800] text-xl"></i>
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="w-10 h-10 flex items-center justify-center bg-[#FFB800]/10 hover:bg-[#FFB800]/20 border border-[#FFB800]/30 rounded-full transition-all cursor-pointer"
                  >
                    <i className="ri-arrow-right-s-line text-[#FFB800] text-xl"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  index === activeIndex 
                    ? 'w-8 bg-[#FFB800]' 
                    : 'w-2 bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#FFB800] mb-2">50K+</div>
            <p className="text-sm text-gray-400">Active Players</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#FFB800] mb-2">4.9/5</div>
            <p className="text-sm text-gray-400">Average Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#FFB800] mb-2">RM 50M+</div>
            <p className="text-sm text-gray-400">Total Winnings</p>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#FFB800] mb-2">24/7</div>
            <p className="text-sm text-gray-400">Customer Support</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <a 
            href="#home"
            className="inline-block px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
          >
            <i className="ri-user-add-line mr-2"></i>
            Join Our Community
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;