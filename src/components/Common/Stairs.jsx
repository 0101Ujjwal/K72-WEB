import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  const stairsParentRf = useRef(null);
  const pageRef = useRef(null);

  // Detect route change
  const currPath = useLocation().pathname;

  useGSAP(() => {
    const tl = gsap.timeline();

    // ✅ Use .set() for non-animatable CSS like display
    tl.set(stairsParentRf.current, { display: "block" });

    tl.from(".stairs", {
      height: 0,
      stagger: { amount: -0.25 },
      ease: "power2.inOut",
    });

    tl.to(".stairs", {
      y: "100%",
      stagger: { amount: -0.25 },
      ease: "power2.inOut",
    });

    // ✅ Again, use .set() for display:none
    tl.set(stairsParentRf.current, { display: "none" });

    // Reset stairs back to starting y
    tl.set(".stairs", { y: "0" });

    // Fade-in + scale page content
    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.2,
      scale: 1.2,
      ease: "power2.out",
    });
  }, [currPath]); // Run again when path changes

  return (
    <div>
      <div ref={stairsParentRf} className="fixed h-screen w-full top-0 z-10">
        <div className="h-full w-full flex">
          <div className="stairs h-full w-1/5 bg-black"></div>
          <div className="stairs h-full w-1/5 bg-black"></div>
          <div className="stairs h-full w-1/5 bg-black"></div>
          <div className="stairs h-full w-1/5 bg-black"></div>
          <div className="stairs h-full w-1/5 bg-black"></div>
        </div>
      </div>

      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stairs;
