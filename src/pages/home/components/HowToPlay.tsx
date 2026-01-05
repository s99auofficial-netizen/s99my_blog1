const HowToPlay = () => {
  const steps = [
    {
      number: '01',
      title: 'Register Account',
      description: 'Sign up in seconds with your mobile number or email address',
      icon: 'ri-user-add-fill'
    },
    {
      number: '02',
      title: 'Make Deposit',
      description: 'Add funds instantly via AUTO Ewallet, TouchnGo, GrabPay, or credit card',
      icon: 'ri-wallet-3-fill'
    },
    {
      number: '03',
      title: 'Choose Game',
      description: 'Select from hundreds of slot games, live casino, sportsbook, or lottery',
      icon: 'ri-gamepad-fill'
    },
    {
      number: '04',
      title: 'Start Winning',
      description: 'Play your favorite games and withdraw your winnings instantly',
      icon: 'ri-trophy-fill'
    }
  ];

  return (
    <section id="how-to-play" className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full filter blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              How to Get Started
            </strong>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Start your winning journey in just 4 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-[#FFB800]/50 to-transparent -translate-x-4"></div>
              )}
              
              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8 hover:border-[#FFB800]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#FFB800]/20 cursor-pointer group">
                <div className="absolute -top-4 -right-4 text-6xl font-bold text-[#FFB800]/10 group-hover:text-[#FFB800]/20 transition-all">
                  {step.number}
                </div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FFB800] to-[#D4AF37] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <i className={`${step.icon} text-3xl text-black`}></i>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FFB800] transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://t.ly/S8dn2"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-block px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-2xl hover:shadow-[#FFB800]/50 transform hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
          >
            <i className="ri-rocket-fill mr-2"></i>
            Get Started Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowToPlay;