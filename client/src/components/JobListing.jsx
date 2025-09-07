import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

function JobListing() {
  const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const jobsPerPage = 6;
  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const start = (page - 1) * jobsPerPage;
  const visibleJobs = jobs.slice(start, start + jobsPerPage);

  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="flex flex-col lg:flex-row gap-10 px-6 py-10 bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <aside className="bg-white w-full lg:w-1/4 p-6 rounded-2xl shadow-lg border border-gray-100">
        {/* Active Search Filters */}
        {isSearched && (searchFilter.title || searchFilter.location) && (
          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-3 text-gray-800">Active Search</h3>
            <div className="flex flex-wrap gap-3">
              {searchFilter.title && (
                <span className="inline-flex items-center bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-full shadow-sm">
                  {searchFilter.title}
                  <button
                    onClick={() => setSearchFilter((prev) => ({ ...prev, title: "" }))}
                    className="ml-2 text-blue-500 hover:text-blue-700"
                  >
                    ✕
                  </button>
                </span>
              )}
              {searchFilter.location && (
                <span className="inline-flex items-center bg-red-100 text-red-700 text-sm font-medium px-3 py-1.5 rounded-full shadow-sm">
                  {searchFilter.location}
                  <button
                    onClick={() => setSearchFilter((prev) => ({ ...prev, location: "" }))}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Toggle Filters */}
        <button
          onClick={() => setShowFilters((prev) => !prev)}
          className="lg:hidden w-full mb-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100"
        >
          {showFilters ? "Hide Filters ✕" : "Show Filters ☰"}
        </button>

        {/* Categories */}
        <div className={showFilters ? "block" : "hidden lg:block"}>
          <h4 className="font-semibold text-lg mb-3 text-gray-800">Categories</h4>
          <ul className="space-y-3 text-gray-600">
            {JobCategories.map((category, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <input type="checkbox" className="accent-blue-600 scale-110" />
                <span className="hover:text-blue-600 cursor-pointer transition">
                  {category}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Locations */}
        <div className={`${showFilters ? "block" : "hidden lg:block"} mt-10`}>
          <h4 className="font-semibold text-lg mb-3 text-gray-800">Locations</h4>
          <ul className="space-y-3 text-gray-600">
            {JobLocations.map((location, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <input type="checkbox" className="accent-blue-600 scale-110" />
                <span className="hover:text-blue-600 cursor-pointer transition">
                  {location}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Job Listings */}
      <section className="w-full lg:w-3/4">
        <header className="mb-8">
          <h2 className="text-3xl font-bold text-blue-700 mb-2">Latest Jobs</h2>
          <p className="text-gray-600">Browse top opportunities and apply today</p>
        </header>

        {/* Job Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleJobs.map((job, idx) => (
            <JobCard key={idx} job={job} />
          ))}
        </div>

        {/* Pagination */}
        {jobs.length > jobsPerPage && (
          <nav className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => changePage(page - 1)}
              disabled={page === 1}
              className="p-2 rounded-full bg-white border shadow-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img src={assets.left_arrow_icon} alt="Prev" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => changePage(i + 1)}
                className={`px-3 py-1 rounded-md border shadow-sm transition font-medium text-sm ${
                  page === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 hover:bg-blue-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => changePage(page + 1)}
              disabled={page === totalPages}
              className="p-2 rounded-full bg-white border shadow-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img src={assets.right_arrow_icon} alt="Next" />
            </button>
          </nav>
        )}
      </section>
    </main>
  );
}

export default JobListing;