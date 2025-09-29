import { Link } from "react-router-dom";
import { StarIcon, Heart } from "lucide-react";

const PropertyCard = ({ property }) => {
  const distanceText = property.distance || "Stay period coming soon";

  const displayRating =
    property.rating || (Math.random() * (5.0 - 4.0) + 4.0).toFixed(2);

  return (
    <Link to={`/rooms/${property._id}`} className="block w-full">
      <div className="group cursor-pointer">
        <div className="relative h-auto w-auto mb-3 rounded-xl overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover transition duration-300 ease-in-out transform group-hover:scale-105"
          />

          <div className="absolute top-3 right-3 p-2 bg-white/50 backdrop-blur-sm rounded-full transition hover:scale-110">
            <Heart className="h-5 w-5 text-black hover:fill-black transition" />
          </div>
        </div>

        <div className="flex items-start justify-between">
          <div className="truncate pr-2">
            <h3 className="font-semibold text-base text-gray-900 truncate">
              {property.location}
            </h3>

            <p className="text-gray-500 text-sm truncate">{distanceText}</p>

            <p className="mt-1 text-gray-900 text-base">
              <span className="font-semibold">${property.pricePerNight}</span>{" "}
              night
            </p>
          </div>

          <div className="flex items-center space-x-1 flex-shrink-0 pt-0.5">
            <StarIcon className="h-4 w-4 text-black fill-black" />
            <span className="text-sm font-medium text-gray-900">
              {displayRating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
