const Features = () => {
  const features = [
    {
      icon: 'ri-wallet-3-fill',
      title: 'AUTO Ewallet Deposit',
      description: 'Instant deposits via TouchnGo, GrabPay, ShopeePay, DuitNow, Visa & MasterCard. Fast, secure, and hassle-free transactions for Malaysian players.'
    },
    {
      icon: 'ri-shield-check-fill',
      title: 'Secure & Licensed',
      description: 'Fully licensed and regulated online casino platform with advanced 256-bit SSL security encryption protecting your data and transactions.'
    },
    {
      icon: 'ri-customer-service-2-fill',
      title: '24/7 Customer Support',
      description: 'Round-the-clock professional assistance via WhatsApp, Telegram, and live chat. Our support team is always ready to help you.'
    },
    {
      icon: 'ri-money-dollar-circle-fill',
      title: 'Fast Withdrawals',
      description: 'Quick and hassle-free withdrawals processed within minutes. Minimum withdrawal RM50. Get your winnings instantly to your account.'
    },
    {
      icon: 'ri-gift-fill',
      title: 'Daily Bonuses & Promotions',
      description: 'Exciting daily check-in rewards, welcome bonuses, lucky draws, cashback offers, and exclusive promotional deals for all players.'
    },
    {
      icon: 'ri-smartphone-fill',
      title: 'Mobile App Available',
      description: 'Download our optimized iOS & Android mobile app for seamless gaming on the go. Play anytime, anywhere with smooth performance.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Why Choose S99MY Online Casino Malaysia?
            </strong>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Experience the <strong>best online casino platform in Malaysia</strong> with unmatched features, security, and benefits for all players
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <article 
              key={index}
              className="group bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8 hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#FFB800]/20 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFB800] to-[#D4AF37] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className={`${feature.icon} text-3xl text-black`}></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FFB800] transition-colors">
                <strong>{feature.title}</strong>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;