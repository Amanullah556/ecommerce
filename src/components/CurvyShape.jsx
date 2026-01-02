import React from "react";

const CurvyShape = () => {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Dark Curved Shape / Arc without Arrow Head */}
      <path
        d="M200,50 C50,50 50,350 200,350"
        stroke="#005f5f" 
        strokeWidth="40"
        strokeLinecap="butt" 
        fill="none"
      />
      {/* Inner Accent Line */}
      <path
        d="M205,65 C75,65 75,335 205,335"
        stroke="#00a8a8"
        strokeWidth="4"
        fill="none"
      />
    </svg>
  );
};

export default CurvyShape;