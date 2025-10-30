import React from 'react';
import { Link } from 'react-router-dom';

const HomeBottamText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2">
      <div className='absolute lg:w-[30vw] right-20 bottom-55 font-[font1] text-xl'>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nemo reprehenderit quam repudiandae ad natus illo asperiores, quia quae ducimus. Molestias possimus ipsa architecto eveniet dolores?</p>
      </div>
      <div className='flex justify-center uppercase lg:border-4 border-2 border-white rounded-full lg:px-10 px-6  hover: hover:border-[#D3FD50] lg:h-44 items-center hover:text-[#D3FD50] transition-all'>
        <Link
          to="/project"
          className="text-[6vw] leading-[5.5vw] lg:mt-6 mt-2 "
        >
          Project
        </Link>
      </div>
      <div className='flex justify-center uppercase lg:border-4 border-2 border-white rounded-full lg:px-10 px-6  hover:border-[#D3FD50] lg:h-44 items-center hover:text-[#D3FD50] transition-all'>
        <Link
          to="/agence"
          className="text-[6vw] leading-[5.5vw] lg:mt-6 mt-2"
        >
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottamText;
