import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { assets, jobsApplied } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";

const Applications = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-12 min-h-[70vh]">
        {/* Resume Section */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-10 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📄 Your Resume
          </h2>
          <div className="flex flex-col gap-4">
            {isEdit ? (
              <div className="space-y-3">
                <label
                  htmlFor="resumeUpload"
                  className="flex items-center cursor-pointer w-fit bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:scale-[1.02] transition"
                >
                  Select Resume
                  <input
                    id="resumeUpload"
                    type="file"
                    accept="application/pdf"
                    hidden
                    onChange={(e) => setResume(e.target.files[0])}
                  />
                  <img
                    src={assets.profile_upload_icon}
                    alt="upload"
                    className="ml-3 w-5 h-5"
                  />
                </label>

                {resume && (
                  <p className="text-sm text-gray-600">
                    Selected File:{" "}
                    <span className="font-medium text-gray-800">
                      {resume.name}
                    </span>
                  </p>
                )}

                <button
                  onClick={() => setIsEdit(false)}
                  className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium shadow hover:bg-green-700 transition"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {resume ? (
                  <a
                    href={URL.createObjectURL(resume)}
                    download={resume.name}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                  >
                    {resume.name}
                  </a>
                ) : (
                  <span className="px-5 py-2 bg-gray-100 text-gray-500 rounded-lg shadow-sm">
                    No Resume Uploaded
                  </span>
                )}
                <button
                  onClick={() => setIsEdit(true)}
                  className="px-5 py-2 border border-gray-400 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Job Applications Section */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            💼 Job Applications
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-gray-600 text-sm uppercase tracking-wide">
                  <th className="text-left px-4 py-2">Company</th>
                  <th className="text-left px-4 py-2">Job Title</th>
                  <th className="text-left px-4 py-2 max-sm:hidden">Location</th>
                  <th className="text-left px-4 py-2 max-sm:hidden">Date</th>
                  <th className="text-left px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {jobsApplied.map((job, index) => (
                  <tr
                    key={index}
                    className="bg-gray-50 hover:bg-gray-100 transition shadow-sm rounded-lg"
                  >
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img
                        src={job.logo}
                        alt={job.company}
                        className="w-9 h-9 rounded-full border border-gray-200"
                      />
                      <span className="font-medium text-gray-800">
                        {job.company}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{job.title}</td>
                    <td className="px-4 py-3 max-sm:hidden text-gray-600">
                      {job.location}
                    </td>
                    <td className="px-4 py-3 max-sm:hidden text-gray-600">
                      {moment(job.date).format("ll")}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold shadow ${
                          job.status === "Accepted"
                            ? "bg-green-100 text-green-700 border border-green-300"
                            : job.status === "Rejected"
                            ? "bg-red-100 text-red-600 border border-red-300"
                            : "bg-blue-100 text-blue-600 border border-blue-300"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Applications;
