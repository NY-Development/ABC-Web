import React, { useState } from "react";
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BakeryCard = ({ company, ownerId }) => {
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();

  const {
    companyName,
    companyLogo,
    branches,
    email,
    phone,
    city,
    country,
    verified,
    mapLocation,
    description,
    website,
    establishedYear,
    owner,
  } = company;

  return (
    <div className="bg-white shadow-lg rounded-2xl border border-orange-100 p-5 hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Company Logo */}
      <div className="flex justify-center mb-4">
        {companyLogo ? (
          <img
            src={companyLogo}
            alt={`${companyName} Logo`}
            className="w-24 h-24 rounded-full object-cover border-4 border-orange-200"
          />
        ) : (
          <div className="w-24 h-24 flex items-center justify-center bg-orange-100 text-orange-600 font-bold rounded-full text-lg">
            {companyName?.charAt(0) || "C"}
          </div>
        )}
      </div>

      {/* Company Name */}
      <h2 className="text-xl font-semibold text-gray-800 text-center mb-2">
        {companyName || "Unnamed Bakery"}
      </h2>

      {/* Branches */}
      {branches && (
        <p className="text-sm text-center text-gray-600 mb-4">
          🌍 Branches: {branches}
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-center gap-3 mt-auto">
        <button
          onClick={() => navigate(`/ownerproducts/${ownerId}`)}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
        >
          See Products
        </button>

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="border border-orange-400 text-orange-500 px-4 py-2 rounded-lg font-medium flex items-center gap-1 hover:bg-orange-50 transition-colors"
        >
          {showDetails ? (
            <>
              Hide Details <ChevronUp size={16} />
            </>
          ) : (
            <>
              View Details <ChevronDown size={16} />
            </>
          )}
        </button>
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="mt-5 text-gray-700 space-y-2 border-t border-orange-100 pt-4">
          {email && (
            <p className="flex items-center gap-2 text-sm">
              <Mail size={16} className="text-orange-500" /> {email}
            </p>
          )}
          {phone && (
            <p className="flex items-center gap-2 text-sm">
              <Phone size={16} className="text-orange-500" /> {phone}
            </p>
          )}
          {city && (
            <p className="flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-orange-500" /> {city}, {country}
            </p>
          )}
          {website && (
            <p className="text-sm">
              🌐 Website:{" "}
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 underline"
              >
                {website}
              </a>
            </p>
          )}
          {description && (
            <p className="text-sm text-gray-600 mt-2 italic">{description}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default BakeryCard;
