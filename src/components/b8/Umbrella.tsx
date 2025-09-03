import React from 'react'

export default function Umbrella() {
  return (
    <div className='mt-5'>
        <div className='flex flex-row gap-5 '>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600 ' >1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] bg-blue-600'>3</div>
        </div>
        <br />
        <div className='flex justify-end gap-4'>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>3</div>
        </div>
        <br />
        <div className='flex justify-center gap-3'>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>3</div>
        </div>
        <br />
        <div className='flex justify-between mt-5'>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>3</div>
        </div>
        <br />
        <div className='flex justify-around mt-5'>
           <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>3</div>
        </div>
        <br />
        <div className='flex justify-evenly mt-5'>
           <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>1</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>2</div>
            <div className='w-[50px] h-[50px] rounded-[5px] bg-blue-600'>3</div>
        </div>
    </div>
  )
}
