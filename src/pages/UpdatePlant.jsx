import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Lottie from "lottie-react";
import { format } from "date-fns";
import successAnim from "../assets/success.json"; 
import { GrUpdate } from "react-icons/gr";
const MySwal = withReactContent(Swal);

const UpdatePlant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    plantName: "",
    imageUrl: "",
    category: "",
    careLevel: "",
    description: "",
    wateringFrequency: "",
    lastWateredDate: "",
    nextWateringDate: "",
    healthStatus: "",
  });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    fetch(`https://plant-care-tracker-server-opal.vercel.app/plants/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPlant(data);
        setFormData({
          plantName: data.plantName || "",
          imageUrl: data.imageUrl || "",
          category: data.category || "",
          careLevel: data.careLevel || "",
          description: data.description || "",
          wateringFrequency: data.wateringFrequency || "",
          lastWateredDate: data.lastWateredDate ? format(new Date(data.lastWateredDate), "yyyy-MM-dd") : "",
          nextWateringDate: data.nextWateringDate ? format(new Date(data.nextWateringDate), "yyyy-MM-dd") : "",
          healthStatus: data.healthStatus || "",
        });
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load plant data");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const result = await MySwal.fire({
      title: "Are you sure?",
      text: "Do you want to update this plant?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, update it!",
      cancelButtonText: "No, cancel",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`https://plant-care-tracker-server-opal.vercel.app/plants/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccessMsg("Plant updated successfully!");
        await MySwal.fire({
          title: <p>Update Successful!</p>,
          html: <Lottie animationData={successAnim} style={{ height: 150 }} loop={false} />,
          showConfirmButton: false,
          timer: 2000,
        });

       
      } else {
        setError("Failed to update plant");
        MySwal.fire("Error", "Failed to update plant", "error");
      }
    } catch {
      setError("Failed to update plant");
      MySwal.fire("Error", "Something went wrong", "error");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading plant data... <span class="loading loading-bars loading-sm"></span> </div>;
  if (error) return <div className="text-red-600 text-center mt-10">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-emerald-400 backdrop-blur-xl shadow-lg rounded-lg mt-10">
<div className="flex items-center justify-center text-center mb-6">
  <div className="text-3xl text-yellow-400 mr-2">
    <GrUpdate />
  </div>
  <h2 className="text-3xl font-bold text-yellow-400">Update Plant</h2>
</div>


      {successMsg && (
        <div className="mb-4 text-center">
          <Lottie animationData={successAnim} loop={false} style={{ height: 150 }} />
          <p className="text-green-700 font-medium mt-2">{successMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block  font-medium mb-1">Plant Name</label>
          <input
            type="text"
            name="plantName"
            value={formData.plantName}
            onChange={handleChange}
            required
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Image URL</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Care Level</label>
          <select
            name="careLevel"
            value={formData.careLevel}
            onChange={handleChange}
            className="select select-bordered w-full"
          >
            <option value="">Select Care Level</option>
            <option value="Easy">Easy</option>
            <option value="Moderate">Moderate</option>
            <option value="Difficult">Difficult</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Watering Frequency</label>
          <input
            type="text"
            name="wateringFrequency"
            value={formData.wateringFrequency}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Last Watered Date</label>
            <input
              type="date"
              name="lastWateredDate"
              value={formData.lastWateredDate}
              onChange={handleChange}
              className="input input-bordered w-full"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Next Watering Date</label>
            <input
              type="date"
              name="nextWateringDate"
              value={formData.nextWateringDate}
              onChange={handleChange}
              className="input input-bordered w-full"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Health Status</label>
          <input
            type="text"
            name="healthStatus"
            value={formData.healthStatus}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        <button type="submit" className="btn btn-warning w-full mt-4">
          Update Plant
        </button>
        <button
        type="button" 
        className="btn btn-secondary w-full mt-4"
        onClick={() => navigate("/my-plants")} 
      >
        Back to My-plants
      </button>
      </form>
    </div>
  );
};

export default UpdatePlant;
