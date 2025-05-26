import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router";
import { MdEdit, MdDelete } from "react-icons/md";
import { FaLeaf } from "react-icons/fa";
import { format } from "date-fns";
import { AuthContext } from "../provider/AuthProvider"; 
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { GiTreehouse } from "react-icons/gi";
import { LuTrees } from "react-icons/lu";
import { MdOutlineCancel } from "react-icons/md";

const MySwal = withReactContent(Swal);

const MyPlants = () => {
  const { user } = useContext(AuthContext);
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.email) return;

    let isMounted = true;
    setLoading(true);

    fetch(`https://plant-care-tracker-server-opal.vercel.app/plants?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setPlants(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Error fetching plants:", err);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [user]);

  const handleDelete = async (plantId) => {
    const result = await MySwal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this plant? This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`https://plant-care-tracker-server-opal.vercel.app/plants/${plantId}`, {
          method: "DELETE",
        });

        if (res.ok) {
          setPlants((prev) => prev.filter((p) => p._id !== plantId));
          await MySwal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Plant deleted successfully.",
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          MySwal.fire("Error", "Failed to delete plant", "error");
        }
      } catch (err) {
        console.error(err);
        MySwal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  if (loading) return (
    <div className="text-center text-lg py-10">
      Loading plants...
      <span className="loading loading-infinity loading-md text-green-600 ml-2"></span>
    </div>
  );

  if (!plants.length) return (
    <div className="text-center text-lg py-10">
      You have no plants added yet.
      <div className="relative inline-block mt-4">
        <LuTrees className="text-green-600 text-5xl" />
        <MdOutlineCancel className="absolute -bottom-4 -right-1 text-red-600 text-4xl" />
      </div>
      <div className="mt-6">
        <button
          onClick={() => navigate("/add-plant")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Your First Plant
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-4 max-w-7xl mx-auto text-base-content">
      <h1 className="text-4xl font-bold mb-8 flex items-center text-center justify-center gap-2 text-green-700">
        <GiTreehouse />My Plants
      </h1>

      <div className="hidden lg:block overflow-x-auto text-base-content">
        <table className="min-w-full border text-base-content border-gray-300 rounded-lg shadow-md">
          <thead className="bg-green-100 text-black">
            <tr>
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Care Level</th>
              <th className="p-3 border">Watering</th>
              <th className="p-3 border">Last Watered</th>
              <th className="p-3 border">Next Watering</th>
              <th className="p-3 border">Health</th>
              <th className="p-3 border">Description</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((plant) => (
              <tr key={plant._id} className="hover:bg-green-500 text-sm">
                <td className="p-2 border text-base-content">
                  <img
                    src={plant.imageUrl}
                    alt={plant.plantName}
                    className="w-16 h-16 object-cover rounded shadow"
                  />
                </td>
                <td className="p-2 border font-medium text-base-content">{plant.plantName}</td>
                <td className="p-2 border text-base-content">{plant.category}</td>
                <td className="p-2 border text-base-content">{plant.careLevel}</td>
                <td className="p-2 border text-base-content">{plant.wateringFrequency}</td>
                <td className="p-2 border text-base-content">
                  {plant.lastWateredDate ? format(new Date(plant.lastWateredDate), "MMM d, yyyy") : "N/A"}
                </td>
                <td className="p-2 border">
                  {plant.nextWateringDate ? format(new Date(plant.nextWateringDate), "MMM d, yyyy") : "N/A"}
                </td>
                <td className="p-2 border">{plant.healthStatus}</td>
                <td className="p-2 border max-w-xs whitespace-pre-wrap">{plant.description}</td>
                <td className="p-2 border">
                  <div className="flex gap-2">
                    <button
                      title="Edit Plant"
                      className="px-2 py-1 text-white bg-blue-600 hover:bg-blue-700 rounded flex items-center gap-1 text-xs"
                      onClick={() => navigate(`/plants/update/${plant._id}`)}
                    >
                      <MdEdit /> Edit
                    </button>
                    <button
                      title="Delete Plant"
                      className="px-2 py-1 text-white bg-red-600 hover:bg-red-700 rounded flex items-center gap-1 text-xs"
                      onClick={() => handleDelete(plant._id)}
                    >
                      <MdDelete /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* mobile view */}
      <div className="lg:hidden space-y-6">
        {plants.map((plant) => (
          <div
            key={plant._id}
            className="border border-green-300 p-4 rounded shadow-md bg-green-50"
          >
            <div className="flex gap-4 items-center mb-4">
              <img
                src={plant.imageUrl}
                alt={plant.plantName}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h2 className="text-xl font-semibold text-green-800">{plant.plantName}</h2>
                <p className="text-sm text-gray-600">{plant.category}</p>
              </div>
            </div>
            <p><strong>Care Level:</strong> {plant.careLevel}</p>
            <p><strong>Watering:</strong> {plant.wateringFrequency}</p>
            <p><strong>Last Watered:</strong> {plant.lastWateredDate ? format(new Date(plant.lastWateredDate), "MMM d, yyyy") : "N/A"}</p>
            <p><strong>Next Watering:</strong> {plant.nextWateringDate ? format(new Date(plant.nextWateringDate), "MMM d, yyyy") : "N/A"}</p>
            <p><strong>Health:</strong> {plant.healthStatus}</p>
            <p className="mt-2"><strong>Description:</strong><br />{plant.description}</p>
            <div className="flex gap-2 mt-4">
              <button
                className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                onClick={() => navigate(`/plants/update/${plant._id}`)}
              >
                <MdEdit /> Edit
              </button>
              <button
                className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                onClick={() => handleDelete(plant._id)}
              >
                <MdDelete /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPlants;
