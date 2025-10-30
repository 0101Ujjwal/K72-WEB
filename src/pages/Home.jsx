import React from 'react'
import Video from '../components/home/Video'
import HomeTopText from '../components/home/HomeTopText'
import HomeBottamText from '../components/home/HomeBottamText'

const Home = () => {
  return (
    <div>
    <div className='fixed h-screen w-screen'>
     <Video /> 
    </div>
    <div className='relative w-screen pb-5 h-screen flex flex-col justify-between'>
      <HomeTopText/>
      <HomeBottamText/>
    </div>
    </div>
  )
}

export default Home
