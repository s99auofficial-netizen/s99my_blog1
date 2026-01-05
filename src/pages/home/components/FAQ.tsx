import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What payment methods does S99MY accept?',
      answer: 'S99MY accepts AUTO Ewallet deposits including TouchnGo, GrabPay, ShopeePay, DuitNow, Visa Card, Master Card, and Credit Card for instant and secure transactions.'
    },
    {
      question: 'What is the minimum deposit amount?',
      answer: 'The minimum deposit amount at S99MY is RM10.00, making it accessible for all players to start gaming.'
    },
    {
      question: 'What games are available on S99MY?',
      answer: 'S99MY offers a wide variety of games including slot games, live casino games, sportsbook betting, lottery, and arcade games from top providers.'
    },
    {
      question: 'How long does withdrawal take?',
      answer: 'Withdrawals are processed instantly and typically completed within minutes. The minimum withdrawal amount is RM50.00.'
    },
    {
      question: 'Is S99MY safe and secure?',
      answer: 'Yes, S99MY is fully licensed and regulated with advanced security encryption to protect your personal and financial information.'
    },
    {
      question: 'How can I contact customer support?',
      answer: 'Our 24/7 customer support team is available via WhatsApp, Telegram, and live chat to assist you with any questions or concerns.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Frequently Asked Questions
            </strong>
          </h2>
          <p className="text-lg text-gray-400">
            Find answers to common questions about S99MY
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-xl overflow-hidden hover:border-[#FFB800]/40 transition-all"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h4 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h4>
                <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-[#FFB800] text-2xl flex-shrink-0 transition-transform`}></i>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-br from-gray-900 to-black border border-[#FFB800]/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-3">
            Still Have Questions?
          </h3>
          <p className="text-gray-400 mb-6">
            Our support team is available 24/7 to help you
          </p>
          <div className="flex items-center justify-center">
            <a 
              href="https://s99my.com/chatroom" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3 text-sm font-bold text-black bg-gradient-to-r from-[#FFB800] to-[#D4AF37] rounded-lg hover:shadow-xl hover:shadow-[#FFB800]/50 transition-all whitespace-nowrap cursor-pointer"
            >
              <i className="ri-message-3-fill mr-2"></i>
              Live Chat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;