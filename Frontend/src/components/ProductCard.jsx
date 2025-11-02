import React, { useState } from "react";
import { 
    Mail, 
    Phone, 
    MapPin, 
    ChevronDown, 
    ChevronUp, 
    User,
    Calendar,
    CheckCircle, 
    Link,
    Store, 
    Layers 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ company }) => {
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
    description,
    website,
    establishedYear,
    owner,
    verified, 
  } = company;

  const displayBranches = branches && Array.isArray(branches) ? branches.join(", ") : null;

  return (
    <div className="bg-white group overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl border border-orange-100 transition-all duration-500 flex flex-col transform hover:scale-[1.02]">
      
      {/* Header Area: Company Logo/Image */}
      <div className="relative h-48 bg-orange-50 flex items-center justify-center overflow-hidden border-b-4 border-orange-100">
        {companyLogo ? (
          <img
            src={companyLogo}
            alt={`${companyName} Logo`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <Store size={64} className="text-orange-400 opacity-70" />
        )}
      </div>

      {/* Main Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Company Name and Verified Status */}
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-2xl font-extrabold text-gray-900 leading-tight">
            {companyName || "Unnamed Bakery"}
          </h2>
          {verified && (
            <span 
                className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md flex items-center gap-1 self-start mt-1"
                title="Verified Partner"
            >
                <CheckCircle size={12} /> Verified : {verified}
            </span>
          )}
        </div>

        {/* Branches */}
        {displayBranches && (
          <p className="text-sm text-gray-700 mb-4 flex items-center gap-2">
            <Layers size={16} className="text-pink-500" />
            <span className="font-semibold">Branches:</span> {displayBranches}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center gap-3 mt-auto pt-4 border-t border-gray-100">
          <button
            onClick={() => navigate("/ownerproducts")}
            className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:bg-orange-600 transition-colors transform hover:translate-y-[-1px]"
          >
            See Products
          </button>

          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-shrink-0 border border-orange-400 text-orange-600 px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-1 hover:bg-orange-50 transition-colors"
          >
            {showDetails ? (
              <>Hide <ChevronUp size={16} /></>
            ) : (
              <>Details <ChevronDown size={16} /></>
            )}
          </button>
        </div>

        {/* Collapsible Details Section */}
        {showDetails && (
          <div className="mt-5 text-gray-700 space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200 transition-all duration-300">
            {description && (
              <p className="text-sm italic text-gray-600 border-b pb-2 mb-3">"{description}"</p>
            )}
            <p className="flex items-center gap-3 text-sm font-medium">
              <MapPin size={18} className="text-orange-500" /> 
              Location: {city || 'N/A'}, {country || 'N/A'}
            </p>
            {email && (
              <p className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-orange-500" /> Email: {email}
              </p>
            )}
            {phone && (
              <p className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-orange-500" /> Phone: {phone}
              </p>
            )}
            {owner && (
              <p className="flex items-center gap-3 text-sm">
                <User size={18} className="text-orange-500" /> Owner: {owner}
              </p>
            )}
            {establishedYear && establishedYear !== 'N/A' && (
              <p className="flex items-center gap-3 text-sm">
                <Calendar size={18} className="text-orange-500" /> Established: {establishedYear}
              </p>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 font-semibold flex items-center gap-2 hover:text-orange-700 transition-colors text-sm pt-2"
              >
                <Link size={18} /> Visit Website
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;