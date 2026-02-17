import React from 'react'

const Navbar = () => {
  return (
    <div className='h-14 flex justify-between items-center border-b-2 text-base sm:text-lg px-4 sm:px-6 lg:px-12 xl:px-28'>
      <div className="left text-xl font-semibold">Store</div>
      <div className="center gap-10 text-base text-gray-500 md:flex hidden">
        <div className="new">New</div>
        <div className="new">Popular</div>
        <div className="new">Collections</div>
        <div className="new">About</div>
      </div>
      <div className="right flex text-gray-500 gap-8 text-xl">
        <div className="icon"><i className="bi bi-search"></i></div>
        <div className="icon"><i className="bi bi-shop-window"></i></div>
      </div>
    </div>
  )
}

export default Navbar
