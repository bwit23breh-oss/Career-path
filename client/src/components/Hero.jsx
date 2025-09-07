import React, { useContext, useRef } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

function Hero() {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleInput = useRef(null);
  const locationInput = useRef(null);

  const handleSearch = () => {
    setSearchFilter({
      title: titleInput.current.value,
      location: locationInput.current.value,
    });
    setIsSearched(true);
  };

  return (
    <section className="w-full px-5 sm:px-8 lg:px-16 mx-auto mt-12">
      {/* Top Hero Banner */}
      <div className="relative flex flex-col items-center justify-center text-center rounded-3xl bg-gradient-to-tl from-pink-200 via-purple-200 to-blue-200 shadow-xl py-16 px-6 overflow-hidden">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 mb-4 tracking-tight">
          Unlock <span className="text-blue-700">Endless Opportunities</span>
        </h1>
        <p className="max-w-2xl text-gray-600 text-sm md:text-lg mb-10">
          Thousands of jobs, countless futures — start your career journey today.
        </p>

        {/* Search Inputs */}
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden max-w-3xl w-full">
          <div className="flex items-center flex-1 px-4 py-3">
            <img src={assets.search_icon} alt="search" className="h-5 mr-3 opacity-60" />
            <input
              ref={titleInput}
              type="text"
              placeholder="Job title or keyword"
              className="w-full text-sm md:text-base text-gray-700 outline-none"
            />
          </div>
          <div className="flex items-center flex-1 px-4 py-3 border-t md:border-t-0 md:border-l border-gray-200">
            <img src={assets.location_icon} alt="location" className="h-5 mr-3 opacity-60" />
            <input
              ref={locationInput}
              type="text"
              placeholder="Enter location"
              className="w-full text-sm md:text-base text-gray-700 outline-none"
            />
          </div>
          <button
            onClick={handleSearch}
            className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-6 py-3 text-sm md:text-base whitespace-nowrap"
          >
            Search Now
          </button>
        </div>
      </div>

      {/* Logos Section */}
      <div className="mt-12 bg-gray-50 rounded-2xl border border-gray-200 p-8 shadow-md">
        <p className="text-center font-semibold text-gray-700 text-base md:text-lg mb-8">
          Companies that trust us
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          <img src={assets.microsoft_logo} alt="Microsoft" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
          <img src={assets.walmart_logo} alt="Walmart" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
          <img src={assets.accenture_logo} alt="Accenture" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
          <img src={assets.samsung_logo} alt="Samsung" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
          <img src={assets.amazon_logo} alt="Amazon" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
          <img src={assets.adobe_logo} alt="Adobe" className="h-6 md:h-8 grayscale hover:grayscale-0 transition" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
