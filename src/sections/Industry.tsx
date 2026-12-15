const industrySegments = [
  {
    title: "Food Service",
    description:
      "Restaurants, cloud kitchens, hotels, caterers, bakeries and mobile food vendors.",
    image: "/users/FoodBusiness.jpg",
  },
  {
    title: "Food Manufacturing",
    description:
      "Food manufacturing and processing businesses managing regulatory records and safety practices.",
    image: "/images/corporate-branches.jpg",
  },
  {
    title: "Food Retail & Trade",
    description:
      "Retailers, wholesalers, distributors and businesses involved in food storage and transportation.",
    image: "/services/salesretails.jpg",
  },
];

const Industry = () => {
  return (
    <section
      id="industry"
      className="bg-white py-14 lg:py-20 border-b border-[#EEE3E0] scroll-mt-[74px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8EEEE] border border-[#E6CACA] text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A1414]">
            Industries We Serve
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E1616]">
            Food Safety for{" "}
            <span className="text-[#8A1414]">Every Segment.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5050] leading-relaxed">
            Support food businesses across preparation, manufacturing, storage,
            distribution and retail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {industrySegments.map((item) => (
            <article
              key={item.title}
              className="card-corporate rounded-2xl bg-white border border-[#EEE3E0] overflow-hidden shadow-2xs group"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E0606]/55 via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-[#1E1616]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5B5050] leading-relaxed mt-1.5">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industry;
