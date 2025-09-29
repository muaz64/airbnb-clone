import { useState, useEffect } from "react";
import Header from "./Header";
import PropertyCard from "./PropertyCard";
import Footer from "./Footer";

const API_BASE_URL = "http://localhost:5000/api";

const fetchProperties = async (filters) => {
  console.log("Fetching properties with filters:", filters);

  const response = await fetch(
    `${API_BASE_URL}/properties?category=${filters.category}`
  );
  if (!response.ok) throw new Error("Failed to fetch properties");
  const allProperties = await response.json();

  return allProperties;
};

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: "All" });

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProperties(filters);
        setProperties(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProperties();
  }, [filters]);

  const groupedProperties =
    filters.category === "All"
      ? {
          "Popular homes in Dhaka District": properties
            .filter((p) => p.location.includes("Dhaka"))
            .slice(0, 6),
          "Available next month in Kuala Lumpur": properties
            .filter((p) => p.location.includes("Kuala Lumpur"))
            .slice(0, 6),
          "Stay in Bangkok": properties
            .filter((p) => p.location.includes("Bangkok"))
            .slice(0, 6),
          "Available next month in London": properties
            .filter((p) => p.location.includes("London"))
            .slice(0, 6),
          "Homes in Toronto": properties
            .filter((p) => p.location.includes("Toronto"))
            .slice(0, 6),
        }
      : {};

  const mainGridProperties =
    filters.category !== "All" ? properties.slice(0, 6) : [];

  return (
    <div>
      <Header setFilters={setFilters} currentCategory={filters.category} />

      <main className="max-w-7xl mx-auto px-5 md:px-10 py-5">
        {loading && <p className="text-center p-10">Loading properties...</p>}
        {error && (
          <p className="text-red-500 text-center p-10">Error: {error}</p>
        )}

        {!loading &&
          filters.category !== "All" &&
          mainGridProperties.length > 0 && (
            <section className="pt-6">
              <h2 className="text-2xl font-semibold pb-4">
                Explore {filters.category} listings
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {mainGridProperties.map((prop) => (
                  <PropertyCard key={prop._id} property={prop} />
                ))}
              </div>
            </section>
          )}

        {filters.category === "All" &&
          !loading &&
          Object.keys(groupedProperties).map(
            (groupTitle, index) =>
              groupedProperties[groupTitle].length > 0 && (
                <section
                  key={groupTitle}
                  className={`pt-6 ${index > 0 ? "mt-6" : ""}`}
                >
                  <h2 className="text-2xl font-semibold pb-4">{groupTitle}</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 ">
                    {groupedProperties[groupTitle].map((prop) => (
                      <PropertyCard key={prop._id} property={prop} />
                    ))}
                  </div>
                </section>
              )
          )}
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
