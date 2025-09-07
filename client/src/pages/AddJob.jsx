import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const AddJob = () => {
  const { setJobs } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner Level");
  const [salary, setSalary] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newJob = {
      id: Date.now(),
      title,
      description,
      location,
      category,
      level,
      salary,
    };

    setJobs((prev) => [newJob, ...prev]);

    setTitle("");
    setDescription("");
    setLocation("Bangalore");
    setCategory("Programming");
    setLevel("Beginner Level");
    setSalary("");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-gradient-to-br from-gray-50 to-gray-100 shadow-xl rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-5">
        <h2 className="text-2xl font-bold">Post a New Job</h2>
        <p className="text-sm opacity-90">Fill in the details below</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        {/* Job Title */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Job Title
          </label>
          <input
            type="text"
            placeholder="Type job title here..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        {/* Job Description */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Job Description
          </label>
          <textarea
            rows="5"
            placeholder="Enter job description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          ></textarea>
        </div>

        {/* Divider */}
        <hr className="border-gray-200" />

        {/* Job Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Programming</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Business</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Bangalore</option>
              <option>New York</option>
              <option>California</option>
              <option>Hyderabad</option>
              <option>Washington</option>
            </select>
          </div>

          {/* Job Level */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Job Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Beginner Level</option>
              <option>Intermediate Level</option>
              <option>Senior Level</option>
            </select>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200" />

        {/* Salary */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Salary ($)
          </label>
          <input
            type="number"
            placeholder="e.g. 2500"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-md hover:scale-[1.02] transition transform"
          >
            ➕ Add Job
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddJob;
