import React from 'react'
import LeftContent from './LeftContent'
import Rightcontent from './Rightcontent'

const Page1Content = () => {
  return (
    <div className='h-[90vh] bg-amber-900 flex gap-10 items-center py-10 px-18'>
      <LeftContent/>
      <Rightcontent/>
    </div>
  )
}

export default Page1Content
