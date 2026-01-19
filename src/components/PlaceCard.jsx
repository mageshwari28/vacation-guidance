import { Link } from "react-router-dom";

function PlaceCard({ place }) {
  return (
    <Link to={`/place/${place.id}`}>
      <div className="bg-white rounded-2xl shadow-xl p-6
                      hover:scale-105 hover:shadow-2xl
                      transition-all duration-300">

        <h3 className="text-xl font-bold text-indigo-700 mb-2">
          {place.name}
        </h3>

        <p className="text-gray-600 mb-1">
          Budget:
          <span className="font-semibold text-purple-600">
            {" "}{place.budget}
          </span>
        </p>

        <p className="text-green-600 font-bold text-lg">
          ₹ {place.cost}
        </p>

        <button
          className="mt-4 w-full py-2 rounded-lg text-white font-semibold
                     bg-blue-600 hover:bg-blue-700"
        >
          View Details
        </button>
      </div>
    </Link>
  );
}

export default PlaceCard;
