const DestinationCard = ({ img, city, price, days }) => {
  return (
    <div className="rounded-2xl overflow-hidden shadow hover:shadow-lg">
      <img src={img} alt={city} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{city}</h3>
        <p className="text-sm text-gray-500">{days} Days Trip</p>
        <p className="text-yellow-600 font-bold">${price}</p>
      </div>
    </div>
  );
};

export default DestinationCard;
