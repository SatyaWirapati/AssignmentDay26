import ServiceCard from "./ServiceCard";

const Services = () => {
  const services = [
    { icon: "🌦️", title: "Calculated Weather", desc: "Built Wicket longer admire do barton vanity itself do in it." },
    { icon: "✈️", title: "Best Flights", desc: "Engrossed listening. Park gate sell they west hard for the." },
    { icon: "🎭", title: "Local Events", desc: "Barton vanity itself do in it. Preferred to men it engrossed listening." },
    { icon: "⚙️", title: "Customization", desc: "We deliver outsourced aviation services for military customers." },
  ];

  return (
    <section className="px-8 py-16 text-center">
      <p className="text-sm font-semibold">CATEGORY</p>
      <h2 className="text-3xl font-bold mb-10">We Offer Best Services</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <ServiceCard key={i} icon={s.icon} title={s.title} desc={s.desc} />
        ))}
      </div>
    </section>
  );
};

export default Services;
