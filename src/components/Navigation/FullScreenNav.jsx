import React, { useContext, useRef } from "react";
import { images, NavbarImage } from "../../assets/images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import NavContext, { NavbarContext } from "../../Context/NavContext";

const FullScreenNav = () => {
  const fullScreenRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  console.log(navOpen);

  const fullNavLinksRef = useRef(null);

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullscreennav", {
      display: "block",
    });

    tl.to(".stairRing", {
      delay: 0.2,
      height: "100% ",
      stagger: {
        amount: -0.3,
      },
    });

    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3,
      },
    });

    tl.to(".navlink", {
      opacity: 1,
    });
  }

  function gsapAnimationReserve() {
    const tl = gsap.timeline();
    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1,
      },
    });

    tl.to(".stairRing", {
      height: 0,
      stagger: {
        amount: 0.1,
      },
    });

    tl.to(".navlink", {
      opacity: 0,
    });

    tl.to(".fullscreennav", {
      display: "none",
    });
  }

useGSAP(() => {
  if (navOpen) {
    gsapAnimation();
    document.body.style.overflow = "hidden"; // prevent background scroll
  } else {
    gsapAnimationReserve();
    document.body.style.overflow = "auto"; // restore scroll when closed
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [navOpen]);


  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className="fullscreennav z-50 h-screen  overflow-hidden w-full absolute"
    >
      <div className="h-screen fixed w-full">
        <div className="h-full w-full flex">
          <div className="stairRing h-full w-1/5 bg-red-900"></div>
          <div className="stairRing h-full w-1/5 bg-red-900"></div>
          <div className="stairRing h-full w-1/5 bg-red-900"></div>
          <div className="stairRing h-full w-1/5 bg-red-900"></div>
          <div className="stairRing h-full w-1/5 bg-red-900"></div>
        </div>
      </div>

      <div ref={fullNavLinksRef} className="relative ">
        <div className="navlink flex w-full lg:p-5 p-2 justify-between items-start">
          <div className="p-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="103"
              height="44"
              viewBox="0 0 103 44"
            >
              <path
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="lg:h-32 h-20 lg:w-32 w-20 relative cursor-pointer "
          >
            <div className="lg:h-44 h-28 lg:w-1 w-0.5 absolute origin-top -rotate-45 bg-[#D3FD50]"></div>
            <div className="lg:h-44 h-28 lg:w-1 w-0.5 absolute right-0 origin-top rotate-45 bg-[#D3FD50]"></div>
          </div>
        </div>

        <div id="all-link" className="lg:py-10 py-24">
          <div className="link origin-top relative border-t-1  ">
            <h1 className="lg:text-[7.5vw] text-5xl font-[font2] text-center lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
              Project
            </h1>
            <div className="moveLink absolute text-black flex top-0  bg-[#D3FD50]">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
            </div>
          </div>
           <div className="link origin-top relative border-t-1  ">
            <h1 className="lg:text-[7.5vw] text-5xl font-[font2] text-center lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
              Agence
            </h1>
            <div className="moveLink absolute text-black flex top-0  bg-[#D3FD50]">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
            </div>
          </div>
           <div className="link origin-top relative border-t-1  ">
            <h1 className="lg:text-[7.5vw] text-5xl font-[font2] text-center lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
              Contact
            </h1>
            <div className="moveLink absolute text-black flex top-0  bg-[#D3FD50]">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
            </div>
          </div>           
           <div className="link origin-top relative border-t-1 border-b-1  ">
            <h1 className="lg:text-[7.5vw] text-5xl font-[font2] text-center lg:leading-[0.8] lg:pt-5 pt-2 uppercase">
              BLOGS
            </h1>
            <div className="moveLink absolute text-black flex top-0  bg-[#D3FD50]">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
                <h2 className="whitespace-nowrap lg:text-[8vw] text-4xl font-[font2] text-center leading-[0.9] mt-1 uppercase">
                  Pour Tour voir
                </h2>
                <img
                  className="lg:h-24 h-14 lg:w-60 w-40 object-cover rounded-full shrink-0"
                  src={NavbarImage.projectpic1}
                  alt=""
                />
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
