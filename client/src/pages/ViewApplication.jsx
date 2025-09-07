import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { viewApplicationsPageData } from "../assets/assets.js";

const ViewApplications = () => {
  const { applications, setApplications } = useContext(AppContext);
  const [filter, setFilter] = useState("all");

  // Use context data if available, otherwise fallback to static data
  const data =
    applications && applications.length > 0
      ? applications
      : viewApplicationsPageData;

  const filteredData =
    filter === "all"
      ? data
      : data.filter((app) => app.jobTitle === filter);

  const handleAccept = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app._id === id ? { ...app, status: "accepted" } : app
      )
    );
  };

  const handleReject = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app._id === id ? { ...app, status: "rejected" } : app
      )
    );
  };

  // Unique job titles for filtering
  const jobTitles = [...new Set(data.map((app) => app.jobTitle))];

  return (
    <div className="max-w-6xl mx-auto mt-10 bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5">
        <h2 className="text-2xl font-bold text-white">📑 View Applications</h2>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow">
          <label className="text-sm font-medium text-gray-700">
            Filter by Job:
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="all">All Jobs</option>
            {jobTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-x-auto p-6">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-gray-600 text-sm uppercase tracking-wide">
              <th className="text-left px-4 py-2">#</th>
              <th className="text-left px-4 py-2">User</th>
              <th className="text-left px-4 py-2">Job Title</th>
              <th className="text-left px-4 py-2 max-sm:hidden">Location</th>
              <th className="text-left px-4 py-2">Resume</th>
              <th className="text-left px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((application, index) => (
              <tr
                key={application._id}
                className="bg-gray-50 hover:bg-gray-100 transition shadow-sm rounded-xl"
              >
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={application.imgSrc}
                    alt={application.name}
                    className="w-9 h-9 rounded-full border border-gray-200"
                  />
                  <span className="font-medium text-gray-800">
                    {application.name}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {application.jobTitle}
                </td>
                <td className="px-4 py-3 max-sm:hidden text-gray-600">
                  {application.location}
                </td>
                <td className="px-4 py-3">
                  <button className="text-blue-600 font-medium hover:underline">
                    📎 Resume
                  </button>
                </td>
                <td className="px-4 py-3">
                  {application.status === "accepted" ? (
                    <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-green-100 text-green-700 border border-green-300">
                      Accepted
                    </span>
                  ) : application.status === "rejected" ? (
                    <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-red-100 text-red-600 border border-red-300">
                      Rejected
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(application._id)}
                        className="px-4 py-1.5 rounded-lg bg-green-600 text-white text-sm shadow hover:bg-green-700 transition"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(application._id)}
                        className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-sm shadow hover:bg-red-700 transition"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
