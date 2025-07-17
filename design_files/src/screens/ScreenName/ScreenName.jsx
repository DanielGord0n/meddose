import React from "react";
import { Link } from "react-router-dom";

export const ScreenName = () => {
  return (
    <div
      className="bg-neutral-100 flex flex-row justify-center w-full"
      data-model-id="15:1284"
    >
      <Link
        className="bg-neutral-100 overflow-hidden w-[390px] h-[844px] relative block"
        to="/screen-3-u8211-age"
      >
        <div className="absolute w-[366px] h-[402px] top-0 left-0">
          <img
            className="absolute w-[342px] h-[402px] top-0 left-0"
            alt="Ellipse"
            src="/img/ellipse-2-3.svg"
          />

          <div className="absolute w-[335px] top-[217px] left-[29px] [font-family:'DM_Sans',Helvetica] font-bold text-black text-[26px] tracking-[0] leading-[normal]">
            What is your name?
          </div>

          <div className="absolute w-[341px] h-[60px] top-[277px] left-[25px] bg-neutral-100 rounded-[15px] border border-solid border-black" />

          <div className="absolute w-[291px] top-[291px] left-[54px] [font-family:'DM_Sans',Helvetica] font-normal text-[#9b9696] text-xl tracking-[0] leading-[normal]">
            First name
          </div>

          <div className="absolute w-[103px] top-[49px] left-36 [font-family:'DM_Sans',Helvetica] font-semibold text-[#00000066] text-sm tracking-[0] leading-[normal]">
            Question 1 of 6
          </div>

          <img
            className="absolute w-[31px] h-[31px] top-[43px] left-3 object-cover"
            alt="Chevron left"
            src="/img/chevron-left-5-1-4.png"
          />
        </div>

        <div className="absolute w-[846px] h-[596px] top-[437px] -left-40">
          <div className="absolute w-[290px] h-[290px] top-[258px] left-[47px] bg-[#e9f6f2] rounded-[70px] rotate-[-65.32deg]" />

          <div className="absolute w-[402px] h-[430px] top-[38px] left-[402px] bg-[#e9f6f2] rounded-[70px] rotate-[-12.47deg]" />

          <div className="absolute w-[338px] h-[63px] top-[305px] left-[185px] bg-[#b4ccc7] rounded-[30px]" />

          <div className="absolute w-[60px] top-[322px] left-[324px] [font-family:'DM_Sans',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-[normal]">
            Next
          </div>
        </div>
      </Link>
    </div>
  );
};
