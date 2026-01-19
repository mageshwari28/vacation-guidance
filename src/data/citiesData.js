import theni from "../assets/theni.jpg";
import madurai from "../assets/madurai.jpg";
import coimbatore from "../assets/coimbatore.jpg";
import kerala from "../assets/kerala.jpg";
import meghamalai from "../assets/kerala.jpg";

const cities = [
  {
    id: 1,
    name: "Theni",
    image: theni,
    places: [
      { id: 101, name: "Meghamalai", cost: 3000, image:meghamalai,budget: "Low", activities: ["Trekking", "Photography"] },
      { id: 102, name: "Suruli Falls", cost: 2000, budget: "Low", activities: ["Bathing", "Sightseeing"] }
    ]
  },
  {
    id: 2,
    name: "Madurai",
    image: madurai,
    places: [
      { id: 201, name: "Meenakshi Temple", cost: 1500, budget: "Low", activities: ["Temple Visit", "Shopping"] }
    ]
  },
  {
    id: 3,
    name: "Coimbatore",
    image: coimbatore,
    places: [
      { id: 301, name: "Valparai", cost: 4000, budget: "Medium", activities: ["Hill View", "Nature"] }
    ]
  },
  {
    id: 4,
    name: "Kerala",
    image: kerala,
    places: [
      { id: 401, name: "Munnar", cost: 5000, budget: "Medium", activities: ["Tea Garden", "Boating"] }
    ]
  }
];

export default cities;
