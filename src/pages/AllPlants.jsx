import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineVisibility } from 'react-icons/md';
import { PiPlantThin } from 'react-icons/pi';
import { FaLeaf, FaTint, FaSeedling, FaRegCalendarCheck } from 'react-icons/fa';
import { IoIosImages } from 'react-icons/io';
import { TbCategory2 } from 'react-icons/tb';
import { format } from 'date-fns';
import { GiPlantWatering } from "react-icons/gi";
import { SiLevelsdotfyi } from "react-icons/si";

const AllPlants = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://plant-care-tracker-server-opal.vercel.app/plants')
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

  const sortedPlants = [...plants].sort((a, b) => {
    if (sortBy === 'nextWateringDate') {
      return new Date(a.nextWateringDate || 0) - new Date(b.nextWateringDate || 0);
   } else if (sortBy === 'careLevel') {
  const order = { easy: 1, moderate: 2, difficult: 3 };
  const levelA = a.careLevel?.trim().toLowerCase() || '';
  const levelB = b.careLevel?.trim().toLowerCase() || '';
  return (order[levelA] || 0) - (order[levelB] || 0);
}

    return 0;
  });

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-base-200 bg-opacity-80 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-success"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10 bg-fixed text-base-content">
      <div className="dark:bg-base-200 bg-opacity-80 dark:bg-opacity-90 shadow-xl rounded-xl p-6 backdrop-blur-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700 dark:text-green-300 flex items-center justify-center gap-2">
          <PiPlantThin className="text-4xl" />
          All Plants <FaSeedling className="text-xl" />
        </h2>

        {/* Sort Dropdown */}
        <div className="flex justify-end mb-4">
          <select
            className="select select-sm select-bordered select-secondary w-full max-w-xs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort by</option>
            <option value="nextWateringDate">Next Watering Date</option>
            <option value="careLevel">Care Level</option>
          </select>
        </div>

        {/* Table layout for md and up */}
        <div className="hidden md:block overflow-x-auto">
          <table className="table w-full text-base-content">
            <thead>
              <tr className="text-left text-base font-semibold border-b">
                <th><IoIosImages className="inline mr-1" /> Image</th>
                <th><FaLeaf className="inline mr-1" /> Name</th>
                <th><TbCategory2 className="inline mr-1" /> Category</th>
                <th><SiLevelsdotfyi  className="inline mr-1" /> Care Level</th>
                <th><GiPlantWatering className="inline mr-1" /> Watering</th>
                <th><FaRegCalendarCheck className="inline mr-1" /> Last Watered</th>
                <th><FaRegCalendarCheck className="inline mr-1" /> Next Watering</th>
                <th><MdOutlineVisibility className="inline mr-1" /> Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedPlants.map((plant) => (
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
                  <td className="py-2">{plant.careLevel || 'Unknown'}</td>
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
          {sortedPlants.map((plant) => (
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
                  <TbCategory2 className="inline mr-1" /> {plant.category}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <SiLevelsdotfyi className="inline mr-1 text-yellow-500" /> Care Level: {plant.careLevel || 'Unknown'}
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
