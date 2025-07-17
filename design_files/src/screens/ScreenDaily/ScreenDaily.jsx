import React from "react";
import { Link } from "react-router-dom";

export const ScreenDaily = () => {
  return (
    <div
      className="bg-neutral-50 flex flex-row justify-center w-full"
      data-model-id="15:1621"
    >
      <div className="bg-neutral-50 overflow-hidden w-[390px] h-[844px]">
        <div className="relative w-[869px] h-[999px] left-[-183px]">
          <div className="absolute w-[350px] h-[453px] top-0 left-[183px]">
            <img
              className="absolute w-[342px] h-[402px] top-0 left-0"
              alt="Ellipse"
              src="/img/ellipse-2-6.svg"
            />

            <div className="absolute w-[300px] top-[331px] left-[45px] [font-family:'Lexend_Deca',Helvetica] font-bold text-black text-[33px] text-center tracking-[0] leading-[37.9px] whitespace-nowrap">
              Welcome Bushra
            </div>

            <p className="absolute w-[309px] top-[387px] left-[41px] [font-family:'DM_Sans',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-[normal]">
              Answer a few questions on how you&#39;re feeling to get your
              dosage recommendation for today.
            </p>

            <img
              className="absolute w-[106px] h-[106px] top-4 left-[142px] object-cover"
              alt="Aptamer logo"
              src="/img/aptamer-logo-2-removebg-preview-1-2.png"
            />
          </div>

          <div className="absolute w-[869px] h-[562px] top-[437px] left-0">
            <div className="absolute w-[290px] h-[290px] top-[215px] left-14 bg-[#e4f2f0] rounded-[70px] rotate-[-34.13deg]" />

            <div className="absolute w-[402px] h-[430px] top-[38px] left-[426px] bg-[#e4f2f0] rounded-[70px] rotate-[-12.47deg]" />

            <div className="absolute w-[363px] h-[54px] top-[242px] left-[196px] bg-[#3ba99c] rounded-[10px]" />

            <div className="absolute w-[95px] top-[255px] left-[330px] [font-family:'Open_Sans',Helvetica] font-semibold text-white text-lg tracking-[0] leading-[normal]">
              Let’s Begin
            </div>

            <img
              className="absolute w-[27px] h-[27px] top-64 left-[511px] object-cover"
              alt="Chevron left"
              src="/img/chevron-left-2-2-1.png"
            />

            <Link
              className="absolute w-[390px] h-[94px] top-[313px] left-[183px] bg-white border-t-[0.5px] [border-top-style:solid] border-black block"
              to="/screen-0-u8211-history"
            />

            <div className="absolute w-[41px] top-[359px] left-[308px] [font-family:'DM_Sans',Helvetica] font-extrabold text-black text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
              History
            </div>

            <div className="absolute w-[47px] top-[359px] left-[400px] [font-family:'DM_Sans',Helvetica] font-extrabold text-black text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
              Connect
            </div>

            <div className="absolute w-[35px] top-[359px] left-[505px] [font-family:'DM_Sans',Helvetica] font-extrabold text-black text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
              Profile
            </div>

            <div className="absolute w-[41px] top-[359px] left-[211px] [font-family:'DM_Sans',Helvetica] font-extrabold text-[#3ba99c] text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
              Dosage
            </div>

            <img
              className="absolute w-[26px] h-[26px] top-[333px] left-[314px] object-cover"
              alt="History"
              src="/img/history-3-1.png"
            />

            <img
              className="absolute w-[26px] h-[26px] top-[331px] left-[411px] object-cover"
              alt="Plug zap"
              src="/img/plug-zap-2-2.png"
            />

            <img
              className="absolute w-[26px] h-[26px] top-[331px] left-[510px] object-cover"
              alt="User round pen"
              src="/img/user-round-pen-2-2.png"
            />

            <img
              className="absolute w-[26px] h-[26px] top-[331px] left-[217px] object-cover"
              alt="Stethoscope"
              src="/img/stethoscope-7-1.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
