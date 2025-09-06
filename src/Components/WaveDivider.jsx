import React from "react";

const WaveDivider = () => {
  return (
    <div className="w-full overflow-hidden leading-none absolute -bottom-1">
      <svg
        className="w-full h-32"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#0F0F0F" // yaha tumhe jo section ka neeche wala color chahiye wo dalna hai
          d="M0,192L48,176C96,160,192,128,288,122.7C384,117,480,139,576,170.7C672,203,768,245,864,250.7C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
};

export default WaveDivider;
