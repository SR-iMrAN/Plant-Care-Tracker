import React, { useContext } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { PiTreeThin } from "react-icons/pi";

import { AuthContext } from '../provider/AuthProvider'; 

const AddPlant = () => {
  const { user } = useContext(AuthContext); 

  const handleAddPlant = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newPlant = Object.fromEntries(formData.entries());

   
    newPlant.userEmail = user?.email || 'unknown';
    newPlant.userName = user?.displayName || 'Anonymous';

    console.log(newPlant);

    fetch('https://plant-care-tracker-server-opal.vercel.app/plants', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success('Plant added successfully!');
        form.reset();
      })
      .catch((err) => {
        toast.error('Something went wrong!');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="relative w-full max-w-5xl rounded-xl shadow-lg overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center blur-2xl opacity-10"
          style={{
            backgroundImage: "url('https://i.ibb.co/7ddpmymj/Flux-Dev-A-black-silhouette-of-a-tree-bending-in-the-wind-with-1.jpg')",
          }}
        ></div>

        <div className="relative z-10 p-10 backdrop-blur-sm text-base-content">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-2 flex items-center justify-center gap-2">
            <PiTreeThin className="text-4xl" /> Add New Plant
          </h2>
          <p className="text-center text-orange-600 mb-8">
            Provide the plant details below. Keep your plant care organized and consistent!
          </p>

          <form onSubmit={handleAddPlant} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold">Image URL</label>
              <input type="text" name="imageUrl" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Plant Name</label>
              <input type="text" name="plantName" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Category</label>
              <select name="category" className="select select-bordered w-full">
                <option value="">Select category</option>
                <option value="Succulent">Succulent</option>
                <option value="Fern">Fern</option>
                <option value="Flowering">Flowering</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 font-semibold">Care Level</label>
              <select name="careLevel" className="select select-bordered w-full">
                <option value="">Select care level</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Difficult">Difficult</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-1 font-semibold">Description</label>
              <textarea name="description" className="textarea textarea-bordered w-full h-24" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Watering Frequency</label>
              <input type="text" name="wateringFrequency" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Last Watered Date</label>
              <input type="date" name="lastWateredDate" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Next Watering Date</label>
              <input type="date" name="nextWateringDate" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Health Status</label>
              <input type="text" name="healthStatus" className="input input-bordered w-full" />
            </div>

           
<div>
              <label className="block mb-1 font-semibold">User Email</label>
              <input
                type="email"
                name="userEmail"
                className="input input-bordered w-full"
                value={user?.email || ''}
                readOnly
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">User Name</label>
              <input
                type="text"
                name="userName"
                className="input input-bordered w-full"
                value={user?.displayName || ''}
                readOnly
              />
            </div>
            <div className="md:col-span-2 flex justify-center mt-4">
              <button type="submit" className="bg-[#BEA07D] hover:bg-[#a88b6a] text-white px-6 py-2 rounded transition">
                Add Plant
              </button>
            </div>
          </form>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AddPlant;
