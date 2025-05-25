

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaLeaf, FaTint, FaListAlt, FaRegCalendarCheck } from 'react-icons/fa';
import { MdOutlineDescription } from 'react-icons/md';
import { format } from 'date-fns'; 

const PlantDetails = () => {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://plant-care-tracker-server-opal.vercel.app/plants/${id}`)
      .then((res) => res.json())
      .then((data) => setPlant(data))
      .catch((err) => console.error('Error fetching plant:', err));
  }, [id]);

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 dark:text-gray-400">
        Loading plant details... <span className="loading loading-spinner loading-sm"></span>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen text-base-content bg-fixed bg-center bg-cover px-4 py-10"
      style={{
        backgroundImage: `url('https://i.ibb.co/XfrrLCh5/Flux-Dev-Minimalist-pencil-sketch-of-a-garden-with-trees-plant-2.jpg')`,
      }}
    >
      <div className="max-w-2xl mx-auto bg-white dark:bg-base-200 bg-opacity-80 dark:bg-opacity-90 rounded-lg shadow-xl p-6 backdrop-blur-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700 dark:text-green-300 flex items-center justify-center gap-2">
          <FaLeaf /> {plant.plantName}
        </h2>

        <div className="flex flex-col items-center justify-center text-center">
          <img
            src={plant.imageUrl}
            alt={plant.plantName}
            className="w-48 h-48 object-cover rounded shadow mb-4"
          />
          <ul className="text-lg text-base-content space-y-2">
            <li>
              <FaListAlt className="inline mr-2 text-green-600" />
              <strong>Category:</strong> {plant.category}
            </li>
            <li>
              <FaTint className="inline mr-2 text-blue-500" />
              <strong>Watering Frequency:</strong> {plant.wateringFrequency}
            </li>
            <li>
              <FaRegCalendarCheck className="inline mr-2 text-emerald-500" />
              <strong>Care Level:</strong> {plant.careLevel}
            </li>
            <li>
              <FaRegCalendarCheck className="inline mr-2 text-purple-500" />
              <strong>Last Watered:</strong>{' '}
              {plant.lastWateredDate ? format(new Date(plant.lastWateredDate), 'MMMM d, yyyy') : 'N/A'}
            </li>
            <li>
              <FaRegCalendarCheck className="inline mr-2 text-pink-500" />
              <strong>Next Watering:</strong>{' '}
              {plant.nextWateringDate ? format(new Date(plant.nextWateringDate), 'MMMM d, yyyy') : 'N/A'}
            </li>
            <li>
              <FaLeaf className="inline mr-2 text-lime-600" />
              <strong>Health Status:</strong> {plant.healthStatus}
            </li>
            <li className="text-center">
              <MdOutlineDescription className="inline mr-2 text-lime-600" />
              <strong>Description:</strong>
              <br />
              <span className="block mt-1">{plant.description}</span>
            </li>
          </ul>
        </div>

        <div className="mt-6 text-center">
          <button onClick={() => navigate(-1)} className="btn btn-outline btn-accent">
            ← Back to All Plants
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
