import React from "react";

const Skeleton = ({ width, height, borderRadius = "8px", className = "" }) => {
  return (
    <div 
      className={`skeleton-base ${className}`}
      style={{ 
        width: width || "100%", 
        height: height || "20px",
        borderRadius: borderRadius
      }}
    />
  );
};

export default Skeleton;
