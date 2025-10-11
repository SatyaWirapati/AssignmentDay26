const ServiceCard = ({ icon, title, desc }) => {
  return (
    <div className="p-6 rounded-2xl shadow hover:shadow-lg">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );
};

export default ServiceCard;
