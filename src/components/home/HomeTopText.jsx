import React from "react";
import Video from "./Video";

const HomeTopText = () => {
  return (
    <div className="font-[font1] pt-5  mt-55 lg:mt-0">
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center  uppercase lg:leading-[8vw] leading-[12vw]">L'etincelle</div>
      <div className="lg:text-[9.5vw] text-[12vw] flex items-start justify-center uppercase lg:leading-[8vw] leading-[12vw]">
        qui
        <div className="h-[7vw] w-[16vw] -mt-3 rounded-full overflow-hidden ">
          <Video />
        </div>
        genere
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center  uppercase lg:leading-[8vw] leading-[12vw]">
        la creativite
      </div>
    </div>
  );
};

export default HomeTopText;
