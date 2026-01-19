import { Link } from "react-router-dom";

function CityCard({ city }) {
  return (
    <Link to={`/city/${city.name}`}>
      <div className="rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img src={city.image} className="h-48 w-full object-cover" />
        <div className="p-4 text-center">
          <h3 className="text-xl font-bold">{city.name}</h3>
          <p className="text-gray-500">Click to explore</p>
        </div>
      </div>
    </Link>
  );
}

export default CityCard;
