const Promotions = () => {
  const promotions = [
    {
      title: 'Welcome Bonus',
      description: 'Get RM30 free credit on your first deposit',
      badge: 'New Members',
      icon: 'ri-gift-fill'
    },
    {
      title: 'Daily Check-In',
      description: 'Login daily to earn points and rewards',
      badge: 'Daily',
      icon: 'ri-calendar-check-fill'
    },
    {
      title: 'Lucky Draw',
      description: 'Every RM30 deposit gets 1 lucky number',
      badge: 'Weekly',
      icon: 'ri-trophy-fill'
    },
    {
      title: 'Referral Bonus',
      description: 'Invite friends and earn RM1000 rewards',
      badge: 'Unlimited',
      icon: 'ri-team-fill'
    }
  ];

  return (
    <section id="promotions" className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Exciting Promotions
            </strong>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Boost your winnings with our generous bonuses and promotional offers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {promotions.map((promo, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-6 hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FFB800]/20 cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFB800]/5 rounded-full filter blur-2xl group-hover:bg-[#FFB800]/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-[#FFB800]/10 border border-[#FFB800]/30 rounded-full mb-4">
                  <span className="text-[#FFB800] text-xs font-semibold">{promo.badge}</span>
                </div>
                
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFB800] to-[#D4AF37] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className={`${promo.icon} text-2xl text-black`}></i>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FFB800] transition-colors">
                  {promo.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {promo.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#FFB800]/10 via-[#D4AF37]/10 to-[#FFB800]/10 border border-[#FFB800]/30 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Ready to Claim Your Bonuses?
          </h3>
          <p className="text-gray-400 mb-6">
            Register now and start winning with our exclusive promotional offers
          </p>
          <a
            href="https://t.ly/S8dn2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-block px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
          >
            <i className="ri-gift-2-fill mr-2"></i>
            Claim Bonus Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Promotions;