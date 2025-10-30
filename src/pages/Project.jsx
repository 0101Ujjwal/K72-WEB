import React from 'react'
import ProjectCard from '../components/project/ProjectCard'
import { projectImage } from '../assets/images'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Project = () => {

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() => {
    gsap.from(".hero", {
      height: '60px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: ".ImageScroll",
        start: 'top 100%',
        end: "top -150%",
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh]'>
      <div className='pt-[40vh]'>
        <h2 className='font-[font2] lg:text-[9.5vw] text-6xl uppercase leading-[0.9]'>
          Projects
        </h2>
      </div>

      {/* Parent flex container */}
      <div className='ImageScroll flex flex-wrap lg:gap-4 gap-2 mt-8'>
        {projectImage.map((img, index) => (
          <div
            key={index}
            className='hero w-full lg:w-[49%] h-[400px] sm:h-[500px] lg:h-[850px]'
          >
            <ProjectCard image={img} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Project
