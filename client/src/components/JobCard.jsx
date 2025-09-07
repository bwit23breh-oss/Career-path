import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

function JobCard({ job }) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/apply-job/${job._id}`);
    scrollTo(0, 0);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <img
          src={assets.company_icon}
          alt="Company"
          className="h-10 w-10 object-contain"
        />
        <span className="text-xs font-medium text-gray-400">{job.type || "Full-time"}</span>
      </div>

      {/* Job Title */}
      <h3 className="text-lg md:text-xl font-semibold text-gray-800 leading-snug">
        {job.title}
      </h3>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
          {job.location}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
          {job.level}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-sm text-gray-500 mt-4 line-clamp-3"
        dangerouslySetInnerHTML={{ __html: job.description.slice(0, 160) }}
      ></p>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={handleNavigate}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium text-sm py-2.5 rounded-lg shadow hover:from-blue-700 hover:to-blue-800 transition"
        >
          Apply Now
        </button>
        <button
          onClick={handleNavigate}
          className="flex-1 border border-gray-300 text-gray-600 font-medium text-sm py-2.5 rounded-lg hover:border-gray-400 hover:text-gray-800 transition"
        >
          Learn More
        </button>
      </div>
    </div>
  );
}

export default JobCard;
