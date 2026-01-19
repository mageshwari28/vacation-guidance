
import { useParams } from "react-router-dom";
import cities from "../data/citiesData";

function PlaceDetails() {
  const { id } = useParams();
  let selectedPlace;

  cities.forEach(city => {
    city.places.forEach(place => {
      if (place.id == id) {
        selectedPlace = place;
      }
    });
  });

  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🌄 HERO SECTION */}
      <div className="relative h-[45vh]">
        <img
          src={selectedPlace.image}
          alt={selectedPlace.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            {selectedPlace.name}
          </h1>
        </div>
      </div>

      {/* 📌 CONTENT CARD */}
      <div className="max-w-4xl mx-auto -mt-20 bg-white rounded-3xl shadow-2xl p-10 relative z-10">

        {/* Budget & Cost */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-indigo-50 p-6 rounded-2xl text-center">
            <p className="text-gray-600 font-semibold">Budget Type</p>
            <p className="text-2xl font-bold text-indigo-700 mt-2">
              {selectedPlace.budget}
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-2xl text-center">
            <p className="text-gray-600 font-semibold">Estimated Cost</p>
            <p className="text-2xl font-bold text-green-700 mt-2">
              ₹ {selectedPlace.cost}
            </p>
          </div>
        </div>

        {/* 🎯 ACTIVITIES */}
        <h2 className="text-2xl font-bold text-indigo-800 mb-4">
          Activities You Can Enjoy
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {selectedPlace.activities.map((act, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-xl
                         text-gray-700 font-semibold"
            >
              ✅ {act}
            </div>
          ))}
        </div>

        {/* 🚀 BUTTON */}
        <button
          className="mt-10 w-full py-4 rounded-full text-lg font-semibold text-white
                     bg-gradient-to-r from-indigo-500 to-purple-500
                     hover:from-purple-600 hover:to-indigo-600
                     transition-all duration-300"
        >
          Plan This Trip 🚀
        </button>

      </div>
    </div>
  );
}

export default PlaceDetails;
