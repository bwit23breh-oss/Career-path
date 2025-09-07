import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext";

function Navbar() {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { setShowRecruiterLogin } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-4">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <span className="font-extrabold text-xl text-blue-700 tracking-tight">
            CareerPath
          </span>
        </div>

        {/* Navigation */}
        {user ? (
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-700">
            <Link
              to="/applications"
              className="hover:text-blue-600 transition"
            >
              Applied Jobs
            </Link>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span className="hidden sm:inline text-gray-600">
              Hi, {user.firstName + " " + user.lastName}
            </span>
            <UserButton afterSignOutUrl="/" />
          </nav>
        ) : (
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => setShowRecruiterLogin(true)}
              className="text-gray-600 hover:text-blue-600 font-medium text-sm"
            >
              Recruiter Login
            </button>
            <button
              onClick={() => openSignIn()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-7 py-2 rounded-xl text-sm font-semibold shadow-md transition"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
