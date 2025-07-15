import React from "react";
import { Link } from "react-router-dom";

export const ScreenIntroInput = () => {
  return (
    <div
      className="bg-neutral-100 flex flex-row justify-center w-full"
      data-model-id="15:1015"
    >
      <Link
        className="bg-neutral-100 overflow-hidden w-[390px] h-[844px] relative block"
        to="/screen-2-u8211-sex-selection"
      >
        <div className="absolute w-[342px] h-[402px] top-0 left-0">
          <img
            className="absolute w-[342px] h-[402px] top-0 left-0"
            alt="Ellipse"
            src="/img/ellipse-2-6.svg"
          />

          <p className="absolute w-[300px] top-[237px] left-[42px] [font-family:'Lexend_Deca',Helvetica] font-bold text-black text-[45px] tracking-[0] leading-[51.7px]">
            Your personalized dosage starts here.
          </p>

          <img
            className="absolute w-[106px] h-[106px] top-4 left-[142px] object-cover"
            alt="Aptamer logo"
            src="/img/aptamer-logo-2-removebg-preview-1-2.png"
          />
        </div>

        <div className="absolute w-[858px] h-[608px] top-[437px] left-[-172px]">
          <div className="absolute w-[290px] h-[290px] top-[258px] left-[59px] bg-[#e4f2f0] rounded-[70px] rotate-[-50.03deg]" />

          <div className="absolute w-[402px] h-[430px] top-[38px] left-[414px] bg-[#e4f2f0] rounded-[70px] rotate-[-12.47deg]" />

          <p className="absolute w-[205px] top-[352px] left-[265px] [font-family:'DM_Sans',Helvetica] font-medium text-black text-[17px] tracking-[0] leading-[normal] underline">
            I already have an account
          </p>

          <div className="absolute w-[338px] h-[63px] top-[272px] left-[198px] bg-[#3ba99c] rounded-[20px]" />

          <div className="absolute w-[105px] top-[289px] left-[315px] [font-family:'DM_Sans',Helvetica] font-bold text-white text-xl tracking-[0] leading-[normal]">
            Let’s Begin
          </div>

          <p className="absolute w-[280px] top-[23px] left-[217px] [font-family:'DM_Sans',Helvetica] font-normal text-black text-[22px] tracking-[0] leading-[normal]">
            Just a few quick questions to get started.
          </p>
        </div>
      </Link>
    </div>
  );
};
