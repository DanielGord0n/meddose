import React from "react";
import { Link } from "react-router-dom";

export const ScreenLogoSplash = () => {
  return (
    <div
      className="bg-[#1c3633] flex flex-row justify-center w-full"
      data-model-id="15:923"
    >
      <Link
        className="bg-[#1c3633] w-[390px] h-[844px] relative block"
        to="/screen-1-u8211-intro-input-form-page"
      >
        <img
          className="absolute w-[266px] h-[266px] top-[269px] left-[62px] object-cover"
          alt="Aptamer logo"
          src="/img/aptamer-logo-removebg-preview-1.png"
        />
      </Link>
    </div>
  );
};
