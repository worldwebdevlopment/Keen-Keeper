const SummaryCards = () => {
  const cards = [
    { title: "Total Friends", value: 10, color: "" },
    { title: "On Track", value: 3, color: "text-emerald-600" },
    { title: "Need Attention", value: 6, color: "text-red-600" },
    { title: "Interactions This Month", value: 12, color: "" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-10 relative z-10 pb-10">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center justify-center"
          >
            <p className="text-gray-500 text-[10px] md:text-xs tracking-wide uppercase">
              {card.title}
            </p>

            <p className={`text-3xl md:text-4xl font-bold mt-2 ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default SummaryCards;