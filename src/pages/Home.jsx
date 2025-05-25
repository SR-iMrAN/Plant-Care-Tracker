import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { TbTrees } from "react-icons/tb";
import {
  FaLeaf,
  FaTint,
  FaSun,
  FaBug,
  FaRegLightbulb,
} from "react-icons/fa";
import {
  GiFertilizerBag,
  GiShinyApple,
  GiFlowerPot,
  GiStopSign,
  GiPlantSeed,
  GiBurningTree,
  GiLightningTree,
} from "react-icons/gi";
import { PiPlantFill } from "react-icons/pi";
import { MdOutlineVisibility } from "react-icons/md";

const Home = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch("https://plant-care-tracker-server-opal.vercel.app/plants")
      .then((res) => res.json())
      .then((data) => setPlants(data.slice(0, 6)));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4">
      <section className="my-10">
        <Swiper
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Pagination, Autoplay]}
          className="rounded-xl shadow"
        >
          <SwiperSlide>
            <div className="bg-green-300 p-6 rounded-xl flex flex-col items-center text-center gap-4">
              <FaLeaf className="text-green-600 text-3xl" />
              <div>
                <h2 className="text-lg font-bold">Keep Your Plants Happy</h2>
                <p>Learn to spot the signs of overwatering and underwatering.</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-yellow-500 p-6 rounded-xl flex flex-col items-center text-center gap-4">
              <FaSun className="text-yellow-600 text-3xl" />
              <div>
                <h2 className="text-lg font-bold">Sunlight Matters</h2>
                <p>Find the right amount of sunlight for each plant type.</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-blue-300 p-6 rounded-xl flex flex-col items-center text-center gap-4">
              <FaTint className="text-blue-500 text-3xl" />
              <div>
                <h2 className="text-lg font-bold">Water Wisely</h2>
                <p>Maintain hydration without causing root rot.</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="my-10 text-base-content">
        <div className="flex items-center justify-center gap-2 text-green-500 mb-6">
          <GiPlantSeed className="text-2xl" />
          <h2 className="text-2xl font-bold">New Arrivals</h2>
        </div>
        <Swiper
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
          }}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          speed={1000}
          modules={[Autoplay]}
        >
          {plants.map((plant) => (
            <SwiperSlide key={plant.id}>
              <div className="border rounded-xl p-4 bg-white  text-base-content shadow-md h-full flex flex-col">
                <img
                  src={plant.imageUrl}
                  alt={plant.name}
                  className="w-full h-48 object-fill rounded"
                />
                <h3 className="text-lg text-black font-bold mt-2">{plant.plantName}</h3>
                <p className="text-sm text-black  ">{plant.category}</p>
                <Link to={`/plants/${plant._id}`}>
                  <button className="btn btn-sm  btn-outline btn-success flex items-center gap-1 mt-4 px-4 py-2 bg-green-600 text-base-content rounded hover:bg-green-700">
                    <MdOutlineVisibility className="text-lg" /> View Details
                  </button>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="my-10">
        <div className="flex justify-center items-center my-4 gap-2">
          <GiStopSign className="text-2xl text-red-700" />
          <h2 className="text-2xl font-bold"> Top Plant Care Mistakes</h2>
        </div>
        <ul className="grid md:grid-cols-2 gap-4 text-gray-800">
          <li className="flex gap-3 items-start bg-red-50 p-4 rounded shadow">
            <FaTint className="text-red-500 text-2xl" />
            <div>
              <h3 className="font-bold">Overwatering</h3>
              <p>Too much water can suffocate roots and cause rot.</p>
            </div>
          </li>
          <li className="flex gap-3 items-start bg-red-50 p-4 rounded shadow">
            <GiFertilizerBag className="text-yellow-700 text-2xl" />
            <div>
              <h3 className="font-bold">Over-fertilizing</h3>
              <p>Excess nutrients can burn your plants.</p>
            </div>
          </li>
          <li className="flex gap-3 items-start bg-red-50 p-4 rounded shadow">
            <FaBug className="text-green-700 text-2xl" />
            <div>
              <h3 className="font-bold">Ignoring Pests</h3>
              <p>Pests can quickly destroy healthy plants if left unchecked.</p>
            </div>
          </li>
          <li className="flex gap-3 items-start bg-red-50 p-4 rounded shadow">
            <FaRegLightbulb className="text-orange-500 text-2xl" />
            <div>
              <h3 className="font-bold">Wrong Lighting</h3>
              <p>Placing plants in the wrong light can hinder growth.</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="my-10">
        <div className="flex justify-center items-center my-4 gap-2">
          <PiPlantFill className="text-2xl text-green-400" />
          <h2 className="text-2xl font-bold">Beginner-Friendly Plants</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-4 bg-green-300 rounded shadow">
            <GiFlowerPot className="text-green-600 text-3xl" />
            <div>
              <h3 className="font-bold">Snake Plant</h3>
              <p>Thrives on neglect and purifies air.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-green-300 rounded shadow">
            <GiBurningTree className="text-green-500 text-3xl" />
            <div>
              <h3 className="font-bold">Pothos</h3>
              <p>Grows quickly and adapts to low light.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-green-300 rounded shadow">
            <GiLightningTree className="text-lime-600 text-3xl" />
            <div>
              <h3 className="font-bold">Spider Plant</h3>
              <p>Easy to grow with attractive leaves.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
