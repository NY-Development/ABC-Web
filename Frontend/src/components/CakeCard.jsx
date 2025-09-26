import React from "react";

const CakeCard = ({ image, title }) => {
  return (
    <div className="w-40 flex flex-col items-center text-center">
      <img
        src={image}
        alt={title}
        className="w-40 h-40 object-cover rounded-full shadow-md"
      />
      <h3 className="mt-3 text-white font-medium">{title}</h3>
    </div>
  );
};

export default CakeCard;
