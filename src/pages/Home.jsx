import cities from "../data/citiesData";
import CityCard from "../components/CityCard";
import hero from "../assets/hero.jpg";

function Home() {
  return (
    <div className="min-h-screen">

      {/* HERO SECTION */}
      <div
        className="h-[90vh] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white px-4">
          <h1 className="text-5xl font-extrabold mb-4">
            Vacation Guidance System
          </h1>
          <p className="text-lg max-w-2xl text-center">
            Discover beautiful destinations, plan trips based on your budget,
            and explore amazing activities.
          </p>
        </div>
      </div>

      {/* CITY SECTION */}
      <div className="p-10">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {cities.map(city => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
