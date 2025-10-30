import React, { useRef } from "react";
import { scrollImage } from "../assets/images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Agent = () => {
  const imageRef = useRef(null);
  const imageDivRf = useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.to(imageDivRf.current, {
      scrollTrigger: {
        trigger: imageDivRf.current,
        start: "top 22.6%",
        end: "top -100%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (element) => {
          const imageindex = Math.min(
            scrollImage.length - 1,
            Math.floor(element.progress * scrollImage.length)
          );
          imageRef.current.src = scrollImage[imageindex];
        },
      },
    });
  });

  // useGSAP(() => {
  //   gsap.to(imageDivRf.current, {
  //     scrollTrigger: {
  //       trigger: imageDivRf.current,
  //       markers: true,
  //       start: "top center",
  //       end: "+=2000", // 👈 gives enough space to scroll
  //       scrub: true,
  //       pin: true,
  //       onUpdate: (self) => {
  //         const index = Math.min(
  //           scrollImage.length - 1,
  //           Math.floor(self.progress * scrollImage.length)
  //         );
  //         imageRef.current.src = scrollImage[index];
  //       }
  //     }
  //   });
  // });

  return (
    <div>
      <div className="section1 py-1 relative">
        <div
          ref={imageDivRf}
          className="
            absolute
            overflow-hidden
            h-[30vw] sm:h-[25vw] lg:h-[20vw]
            w-[40vw] sm:w-[25vw] lg:w-[15vw]
            rounded-xl lg:rounded-3xl
            top-40 sm:top-56 lg:top-36
            left-[25vw] sm:left-[28vw] lg:left-[30vw]
          "
        >
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src={scrollImage[0]}
            alt=""
          />
        </div>

        <div className="relative font-[font2]">
          <div className="mt-[35vh] sm:mt-[45vh] lg:mt-[55vh]">
            <h1 className="text-[22vw] sm:text-[20vw] lg:text-[19vw] text-center uppercase leading-[20vw] sm:leading-[18vw] lg:leading-[17vw]">
              Soixan7e <br />
              Douze
            </h1>
          </div>

          <div className="px-4 sm:pl-[25%] lg:pl-[40%] mt-10 lg:mt-20">
            <p className="text-lg sm:text-3xl lg:text-5xl leading-tight">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re inquisitive and
              open-minded, and we make sure creativity crowds out ego from every
              corner. A brand is a living thing, with values, a personality and
              a story. If we ignore that, we can achieve short-term success, but
              not influence that goes the distance. We bring that perspective to
              every brand story we help tell.
            </p>
          </div>
        </div>
      </div>

      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agent;
