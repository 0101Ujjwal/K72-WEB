import React from 'react'

const ProjectCard = (props) => {
  return (
    <>
      <div className='group relative h-full w-full transition-all rounded-none hover:rounded-[70px] overflow-hidden'>
        <img
          className='h-full w-full object-cover'
          src={props.image}
          alt="Project"
        />
        <div className='opacity-0 transition-all duration-500 group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 h-full w-full bg-black/20'>
          <h2 className='uppercase text-2xl sm:text-3xl lg:text-5xl font-[font1] text-white border-white border-4 rounded-full px-6 py-3'>
            Voir le projet
          </h2>
        </div>
      </div>
    </>
  )
}

export default ProjectCard
