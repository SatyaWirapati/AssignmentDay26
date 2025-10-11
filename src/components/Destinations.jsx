import DestinationCard from "./DestinationCard";

const Destinations = () => {
  const destinations = [
    { img: "/rome.jpg", city: "Rome, Italy", price: "5.42k", days: 10 },
    { img: "/london.jpg", city: "London, UK", price: "4.2k", days: 12 },
    { img: "/europe.jpg", city: "Full Europe", price: "15k", days: 28 },
  ];

  return (
    <section className="px-8 py-16">
      <h2 className="text-3xl font-bold mb-10 text-center">Top Destinations</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {destinations.map((d, i) => (
          <DestinationCard
            key={i}
            img={d.img}
            city={d.city}
            price={d.price}
            days={d.days}
          />
        ))}
      </div>
    </section>
  );
};

export default Destinations;
