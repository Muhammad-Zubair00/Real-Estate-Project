import React from 'react'
import { proppic } from '../assets/propspic'

function Footer() {
  return (
    <div className='bg-dark2 text-t-white'>

      <div className='p-5 '>
        <h1 className='mb-2 font-bold text-xl'>ABOUT US</h1>
        <p>inHouse is the largest full-service real estate and property management company. We offer expertise in the marketing and sale of a wide range of properties, including residential real estate, farms and lifestyle blocks, as well as commercial and industrial properties that we hope may interest you.</p>
      </div>

      <div className='sm:flex min-w-full '>
        <div className='sm:w-1/2 sm:flex flex-col justify-center items-center px-5'>
          <div>
            <h1 className='text-xl font-bold py-4'>RECENT BLOGS POSTS</h1>
            <a href="" className='font-light'>Real Estate Guide: 7 Important Tips For Buying A House </a>
            <p >by Mike Barnes . 2 days ago</p>
            <a href="" className='font-light'>Real Estate Guide: 7 Important Tips For Buying A House </a>
            <p >by Mike Barnes . 2 days ago</p>
          </div>
        </div>

        <div className='px-4'>
          <h1 className='text-xl font-bold py-4'>GALLERY</h1>
          <div className='sm:grid sm:grid-cols-3 grid grid-cols-4'>
            <img className='max-h-24' src={proppic.rproppic1} alt="" />
            <img className='max-h-24' src={proppic.rproppic2} alt="" />
            <img className='max-h-24' src={proppic.rproppic3} alt="" />
            <img className='max-h-24' src={proppic.rproppic4} alt="" />
            <img className='max-h-24' src={proppic.rproppic4} alt="" />
            <img className='max-h-24' src={proppic.rproppic3} alt="" />
            <img className='max-h-24' src={proppic.rproppic2} alt="" />
            <img className='max-h-24' src={proppic.rproppic1} alt="" />
          </div>
        </div>
      </div>



    </div>
  )
}

export default Footer