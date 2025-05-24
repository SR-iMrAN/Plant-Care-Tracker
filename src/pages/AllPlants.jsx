import React, { useEffect, useState } from 'react';
import { Link } from 'react-router'; 
import { MdOutlineVisibility } from 'react-icons/md';
import { PiPlantThin } from 'react-icons/pi';
import { FaLeaf, FaTint, FaSeedling, FaRegCalendarCheck } from 'react-icons/fa';
import { IoIosImages } from 'react-icons/io';
import { TbCategory2 } from 'react-icons/tb';
import { format } from 'date-fns';

const AllPlants = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:3002/plants')
      .then(res => res.json())
      .then(data => {
        setPlants(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching plants:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-base-200 bg-opacity-80 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen px-4 py-10 bg-fixed text-base-content bg-center bg-no-repeat bg-cover"
      style={{
        backgroundImage: `url('https://i.ibb.co/XfrrLCh5/Flux-Dev-Minimalist-pencil-sketch-of-a-garden-with-trees-plant-2.jpg')`,
      }}
    >
      <div className="bg-white dark:bg-base-200 bg-opacity-80 dark:bg-opacity-90 shadow-xl rounded-xl p-6 backdrop-blur-lg">
        <h2 className="text-3xl font-bold text-center mb-8 text-green-700 dark:text-green-300 flex items-center justify-center gap-2">
          <PiPlantThin className="text-4xl" />
          All Plants <FaSeedling className="text-xl" />
        </h2>

        {/* Table layout for md and up */}
        <div className="hidden md:block overflow-x-auto">
          <table className="table w-full text-base-content">
            <thead>
              <tr className="text-left text-base font-semibold border-b">
                <th><IoIosImages className="inline mr-1" /> Image</th>
                <th><FaLeaf className="inline mr-1" /> Name</th>
                <th><TbCategory2 className="inline mr-1" /> Category</th>
                <th><FaTint className="inline mr-1" /> Watering</th>
                <th><FaRegCalendarCheck className="inline mr-1" /> Last Watered</th>
                <th><FaRegCalendarCheck className="inline mr-1" /> Next Watering</th>
                <th><MdOutlineVisibility className="inline mr-1" /> Action</th>
              </tr>
            </thead>
            <tbody>
              {plants.map((plant) => (
                <tr
                  key={plant._id}
                  className="hover:bg-base-100 dark:hover:bg-base-300 transition"
                >
                  <td className="py-2">
                    <img
                      src={plant.imageUrl}
                      alt={plant.plantName}
                      className="w-16 h-16 object-cover rounded shadow"
                    />
                  </td>
                  <td className="py-2 font-medium">{plant.plantName}</td>
                  <td className="py-2">{plant.category}</td>
                  <td className="py-2">{plant.wateringFrequency}</td>
                  <td className="py-2">
                    {plant.lastWateredDate ? format(new Date(plant.lastWateredDate), 'MMM d, yyyy') : 'N/A'}
                  </td>
                  <td className="py-2">
                    {plant.nextWateringDate ? format(new Date(plant.nextWateringDate), 'MMM d, yyyy') : 'N/A'}
                  </td>
                  <td className="py-2">
                    <Link to={`/plants/${plant._id}`}>
                      <button className="btn btn-sm btn-outline btn-success flex items-center gap-1">
                        <MdOutlineVisibility className="text-lg" /> View
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Card layout for small devices */}
        <div className="md:hidden grid grid-cols-1 gap-4 mt-6">
          {plants.map((plant) => (
            <div
              key={plant._id}
              className="bg-white dark:bg-base-100 rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4"
            >
              <img
                src={plant.imageUrl}
                alt={plant.plantName}
                className="w-full sm:w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="text-lg font-bold flex items-center gap-2 text-green-700 dark:text-green-300">
                  <FaLeaf /> {plant.plantName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <FaSeedling className="inline mr-1" /> {plant.category}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <FaTint className="inline mr-1" /> {plant.wateringFrequency}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <FaRegCalendarCheck className="inline mr-1 text-purple-500" /> Last:{" "}
                  {plant.lastWateredDate ? format(new Date(plant.lastWateredDate), 'MMM d') : 'N/A'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <FaRegCalendarCheck className="inline mr-1 text-pink-500" /> Next:{" "}
                  {plant.nextWateringDate ? format(new Date(plant.nextWateringDate), 'MMM d') : 'N/A'}
                </p>
              </div>
              <Link to={`/plants/${plant._id}`}>
                <button className="btn btn-sm btn-success mt-2 sm:mt-auto self-start sm:self-center">
                  <MdOutlineVisibility className="text-lg mr-1" />
                  View
                </button>
              </Link>
            </div>
          ))}
        </div>

        {plants.length === 0 && (
          <div className="text-center mt-6 text-gray-500 dark:text-gray-400">
            No plants found in the database.
          </div>
        )}
      </div>
    </div>
  );
};

export default AllPlants;
