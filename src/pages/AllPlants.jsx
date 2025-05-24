import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineVisibility } from 'react-icons/md';
import { PiPlantThin } from 'react-icons/pi';
import { FaLeaf } from 'react-icons/fa';

const AllPlants = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/plants')
      .then(res => res.json())
      .then(data => setPlants(data))
      .catch(err => console.error('Error fetching plants:', err));
  }, []);

  return (
    <div
      className="min-h-screen px-4 py-10 bg-fixed text-base-content bg-center bg-no-repeat bg-cover "
      style={{
        backgroundImage: `url('https://i.ibb.co/XfrrLCh5/Flux-Dev-Minimalist-pencil-sketch-of-a-garden-with-trees-plant-2.jpg')`,
      }}
    >
      <div className="bg-white dark:bg-base-200 bg-opacity-80 dark:bg-opacity-90 shadow-xl rounded-xl p-6 overflow-x-auto backdrop-blur-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700 dark:text-green-300 flex items-center justify-center gap-2">
          <PiPlantThin className="text-4xl" />
          All Plants
        </h2>

        <table className="table w-full text-base-content">
          <thead>
            <tr className="text-left text-base font-semibold border-b">
              <th><FaLeaf className="inline mr-1" /> Image</th>
              <th><FaLeaf className="inline mr-1" /> Name</th>
              <th><FaLeaf className="inline mr-1" /> Category</th>
              <th><FaLeaf className="inline mr-1" /> Watering</th>
              <th><FaLeaf className="inline mr-1" /> Action</th>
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
