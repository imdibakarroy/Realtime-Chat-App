import React from 'react'
import Sidebar from './Sidebar'
import MessageContainer from './MessageContainer'

function HomePage() {
  return (
    <div className='flex h-full border rounded-lg overflow-hidden sm:h-[450px] md:h-[550px] bg-white/20 backdrop-blur-sm border-white/20'>
      <Sidebar />
      <MessageContainer />
    </div>
  )
}

export default HomePage
