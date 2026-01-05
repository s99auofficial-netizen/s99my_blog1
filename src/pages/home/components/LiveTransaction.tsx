const LiveTransaction = () => {
  const transactions = [
    { user: '60******398', amount: 'RM10.00', type: 'deposit', game: 'MEGA888H52' },
    { user: '60*******797', amount: 'RM169.43', type: 'withdraw', game: 'EVOLUTION' },
    { user: '60******414', amount: 'RM20.00', type: 'deposit', game: 'JILI' },
    { user: '60******623', amount: 'RM100.20', type: 'withdraw', game: 'PGS' },
    { user: '60*******453', amount: 'RM52.69', type: 'withdraw', game: 'JILI' },
    { user: '60******284', amount: 'RM50.00', type: 'deposit', game: 'MEGA888' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFB800] rounded-full filter blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">Live Now</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <strong className="bg-gradient-to-r from-[#FFB800] to-[#D4AF37] bg-clip-text text-transparent">
              Live Transactions
            </strong>
          </h2>
          <p className="text-lg text-gray-400">
            Real-time deposits and withdrawals happening right now
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-[#FFB800]/20 rounded-2xl p-8 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <i className="ri-arrow-up-circle-fill text-green-500 text-2xl"></i>
                <h3 className="text-xl font-bold text-green-500">Top Up</h3>
              </div>
              <div className="space-y-3">
                {transactions.filter(t => t.type === 'deposit').map((transaction, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between bg-black/50 border border-green-500/20 rounded-lg p-4 hover:border-green-500/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                        <i className="ri-user-fill text-green-500"></i>
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{transaction.user}</div>
                        <div className="text-gray-500 text-xs">{transaction.game}</div>
                      </div>
                    </div>
                    <div className="text-green-500 font-bold">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6">
                <i className="ri-arrow-down-circle-fill text-red-500 text-2xl"></i>
                <h3 className="text-xl font-bold text-red-500">Withdraw</h3>
              </div>
              <div className="space-y-3">
                {transactions.filter(t => t.type === 'withdraw').map((transaction, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between bg-black/50 border border-red-500/20 rounded-lg p-4 hover:border-red-500/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center">
                        <i className="ri-user-fill text-red-500"></i>
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{transaction.user}</div>
                        <div className="text-gray-500 text-xs">{transaction.game}</div>
                      </div>
                    </div>
                    <div className="text-red-500 font-bold">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveTransaction;