import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const ManageJobs = () => {
  const { jobs, setJobs } = useContext(AppContext);
  const [editingJob, setEditingJob] = useState(null);

  const toggleVisibility = (jobId) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === jobId ? { ...job, visible: !job.visible } : job
      )
    );
  };

  const handleEdit = (job) => {
    setEditingJob(job);
  };

  const handleSave = () => {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === editingJob.id ? editingJob : job
      )
    );
    setEditingJob(null);
  };

  const handleDelete = (jobId) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs((prevJobs) => prevJobs.filter((job) => job.id !== jobId));
    }
  };

  const formatDate = (dateString) => {
    const options = { day: "numeric", month: "short", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-5">
        <h2 className="text-2xl font-bold text-white">⚙️ Manage Jobs</h2>
      </div>

      <div className="overflow-x-auto p-6">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-gray-600 text-sm uppercase tracking-wide">
              <th className="text-left px-4 py-2">Job Title</th>
              <th className="text-left px-4 py-2">Date</th>
              <th className="text-left px-4 py-2">Location</th>
              <th className="text-left px-4 py-2">Applicants</th>
              <th className="text-left px-4 py-2">Visible</th>
              <th className="text-left px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="bg-gray-50 hover:bg-gray-100 transition shadow-sm rounded-xl"
              >
                {/* Job Title */}
                <td className="px-4 py-3 font-medium text-gray-800">
                  {editingJob && editingJob.id === job.id ? (
                    <input
                      type="text"
                      value={editingJob.title}
                      onChange={(e) =>
                        setEditingJob({ ...editingJob, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    job.title
                  )}
                </td>

                {/* Date */}
                <td className="px-4 py-3 text-gray-600">
                  {editingJob && editingJob.id === job.id ? (
                    <input
                      type="date"
                      value={editingJob.date}
                      onChange={(e) =>
                        setEditingJob({ ...editingJob, date: e.target.value })
                      }
                      className="px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    formatDate(job.date || new Date())
                  )}
                </td>

                {/* Location */}
                <td className="px-4 py-3 text-gray-600">
                  {editingJob && editingJob.id === job.id ? (
                    <select
                      value={editingJob.location}
                      onChange={(e) =>
                        setEditingJob({
                          ...editingJob,
                          location: e.target.value,
                        })
                      }
                      className="px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Bangalore">Bangalore</option>
                      <option value="San Francisco">San Francisco</option>
                      <option value="London">London</option>
                      <option value="Dubai">Dubai</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="New Delhi">New Delhi</option>
                      <option value="Chennai">Chennai</option>
                    </select>
                  ) : (
                    job.location
                  )}
                </td>

                {/* Applicants */}
                <td className="px-4 py-3 text-gray-700 font-medium">
                  {job.applicants || 0}
                </td>

                {/* Visibility Toggle */}
                <td className="px-4 py-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={job.visible !== false}
                      onChange={() => toggleVisibility(job.id)}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 transition relative after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  {editingJob && editingJob.id === job.id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="px-4 py-1.5 bg-green-600 text-white rounded-lg text-sm shadow hover:bg-green-700 transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingJob(null)}
                        className="px-4 py-1.5 bg-gray-500 text-white rounded-lg text-sm shadow hover:bg-gray-600 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(job)}
                        className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm shadow hover:bg-blue-700 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="px-4 py-1.5 bg-red-600 text-white rounded-lg text-sm shadow hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {jobs.length === 0 && (
          <div className="text-center py-10 text-gray-500 italic">
            🚀 No jobs posted yet. Click <span className="font-semibold">"Add Job"</span> to create your first posting.
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
