import { useParams } from "react-router-dom";
import { useState } from "react";
import cities from "../data/citiesData";
import PlaceCard from "../components/PlaceCard";

function CityDetails() {
  const { name } = useParams();
  const city = cities.find(c => c.name === name);

  const [budget, setBudget] = useState("");
  const [show, setShow] = useState(false);

  const filteredPlaces = city.places.filter(
    place => place.cost <= budget
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🌄 HERO SECTION */}
      <div className="relative h-[50vh]">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            {city.name}
          </h1>
          <p className="mt-3 text-lg opacity-90">
            Plan your perfect trip within your budget
          </p>
        </div>
      </div>

      {/* 💰 BUDGET CARD */}
      <div className="max-w-xl mx-auto -mt-16 bg-white rounded-3xl shadow-2xl p-8 relative z-10">
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-4">
          Enter Your Budget 💸
        </h2>

        <input
          type="number"
          placeholder="Eg: 3000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full border-2 border-indigo-300 rounded-xl p-4 text-lg
                     focus:outline-none focus:border-indigo-600"
        />

        <button
          onClick={() => setShow(true)}
          className="w-full mt-5 py-3 rounded-xl font-semibold text-white
                     bg-gradient-to-r from-indigo-500 to-purple-500
                     hover:from-purple-600 hover:to-indigo-600
                     transition-all duration-300"
        >
          Show Places 🚀
        </button>
      </div>

      {/* 🏔️ PLACES SECTION */}
      {show && (
        <div className="p-10">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
            Places Within ₹{budget}
          </h2>

          {filteredPlaces.length === 0 ? (
            <p className="text-center text-red-600 text-lg font-semibold">
              ❌ No places available in this budget
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredPlaces.map(place => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CityDetails;
