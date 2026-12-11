import React from 'react'

export default function PageLoader({height = "100vh"}) {
  return (
    <div
    style={{minHeight : height}}
     className='w-full  flex items-center justify-center'>
        <div className="w-12 h-12 border-4 border-white border-t-[#BD5D3C] animate-spin rounded-full"></div>
      
    </div>
  )
}
