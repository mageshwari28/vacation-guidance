
import { Link } from "react-router-dom";

function Cities() {
  const cities = ["Theni", "Madurai", "Coimbatore", "Kerala"];

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        Explore Cities
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cities.map(city => (
          <Link
            key={city}
            to={`/city/${city}`}
            className="bg-white shadow-lg rounded-xl p-6
                       hover:scale-105 transition text-center"
          >
            <h3 className="text-xl font-semibold">{city}</h3>
            <p className="text-gray-500 mt-2">
              Click to explore places
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Cities;
