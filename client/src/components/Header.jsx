import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  GlobeIcon,
  MenuIcon,
  SearchIcon,
  Home,
  Activity,
  Bell,
} from "lucide-react";

const Header = ({ setFilters }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleCategoryClick = (categoryName) => {
    if (setFilters) {
      setFilters({ category: categoryName });
    }
  };

  const searchBarContainerClasses = isScrolled
    ? "hidden"
    : "w-full max-w-3xl mt-4";

  const searchBarContentClasses = "h-16";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md p-5 flex flex-col items-center transition-all duration-300">
      <div className="w-full max-w-7xl flex justify-between items-center">
        <Link to="/" className="relative flex items-center h-10 cursor-pointer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg"
            alt="Airbnb Logo"
            className="h-8"
          />
        </Link>

        {isScrolled ? (
          <div className="flex-1 flex justify-center">
            <div className="flex items-center bg-white border border-gray-200 rounded-full shadow-md h-12 max-w-md divide-x divide-gray-200 cursor-pointer hover:shadow-lg transition">
              <div className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100 rounded-l-full">
                <Home className="h-4 w-4 mr-2" />
                <p className="text-sm font-semibold">Anywhere</p>
              </div>

              <div className="flex-1 px-4 py-2 cursor-pointer hover:bg-gray-100">
                <p className="text-sm font-semibold text-gray-600">Anytime</p>
              </div>

              <div className="flex items-center px-2 py-2 cursor-pointer hover:bg-gray-100 rounded-r-full">
                <p className="text-sm font-semibold text-gray-400">
                  Add guests
                </p>

                <button className="flex items-center justify-center h-8 w-8 bg-red-500 text-white rounded-full flex-shrink-0 ml-3">
                  <SearchIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex items-center space-x-6">
            <div
              className="flex flex-col items-center cursor-pointer text-gray-800 border-b-2 border-black pb-2"
              onClick={() => handleCategoryClick("Homes")}
            >
              <Home className="h-6 w-6" />
              <p className="text-sm font-semibold">Homes</p>
            </div>
            <div
              className="flex flex-col items-center cursor-pointer text-gray-500 hover:text-gray-800"
              onClick={() => handleCategoryClick("Experiences")}
            >
              <Activity className="h-6 w-6" />
              <p className="text-sm">
                Experiences{" "}
                <span className="text-[0.6rem] bg-red-500 text-white px-1 rounded-full relative -top-2 left-1">
                  NEW
                </span>
              </p>
            </div>
            <div
              className="flex flex-col items-center cursor-pointer text-gray-500 hover:text-gray-800"
              onClick={() => handleCategoryClick("Services")}
            >
              <Bell className="h-6 w-6" />
              <p className="text-sm">
                Services{" "}
                <span className="text-[0.6rem] bg-red-500 text-white px-1 rounded-full relative -top-2 left-1">
                  NEW
                </span>
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-4 justify-end">
          <Link
            to="/host"
            className="hidden md:inline cursor-pointer hover:bg-gray-100 p-2 rounded-full"
          >
            Become a host
          </Link>
          <Link
            to="/language"
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer"
          >
            <GlobeIcon className="h-4 w-4" />
          </Link>

          <div className="flex items-center space-x-2 p-2 bg-gray-100 hover:bg-gray-200 rounded-full cursor-pointer transition">
            <MenuIcon className="h-4 w-4 text-black" />
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${searchBarContainerClasses}`}
      >
        <div
          className={`flex justify-between items-center bg-white border-2 border-gray-200 rounded-full shadow-lg divide-x divide-gray-200 ${searchBarContentClasses}`}
        >
          <div className="flex-1 px-5 py-2 cursor-pointer hover:bg-gray-100 rounded-l-full">
            <p className="text-xs font-bold">Where</p>
            <input
              type="text"
              placeholder="Search destinations"
              className="w-full text-sm text-gray-600 placeholder-gray-400 bg-transparent outline-none"
            />
          </div>

          <div className="flex-1 px-5 py-2 cursor-pointer hover:bg-gray-100">
            <p className="text-xs font-bold">Check in</p>
            <p className="text-sm text-gray-500">Add dates</p>
          </div>

          <div className="flex-1 px-5 py-2 cursor-pointer hover:bg-gray-100">
            <p className="text-xs font-bold">Check out</p>
            <p className="text-sm text-gray-500">Add dates</p>
          </div>

          <div className="flex items-center flex-grow-0 px-2 py-2">
            <div className="px-3 cursor-pointer hover:bg-gray-100 rounded-lg">
              <p className="text-xs font-bold">Who</p>
              <p className="text-sm text-gray-500">Add guests</p>
            </div>
            <button className="flex items-center justify-center h-12 w-12 bg-red-500 text-white rounded-full flex-shrink-0 ml-2">
              <SearchIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
