import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className='h-[75px] bg-[#f1f1f1] flex justify-center items-center overflow-hidden mb-[65px]'>
        <div className="container flex justify-between items-center">
            <NavLink to={"/"}>
                <div className='bg-emerald-700 cursor-pointer text-center text-white py-[10px] px-[18px] inline font-bold text-[20px] rounded-r-[12px] shadow-2xl'>Logo</div>
            </NavLink>
            <p className='text-[20px] bg-indigo-200 text-center text-white py-[4px] px-[18px] inline font-bold rounded-[12px] shadow-2xl'>Food Delivery</p>
            <NavLink to={"/addFood"}>
                <button className='bg-white cursor-pointer text-center text-black py-[8px] px-[18px] inline font-bold text-[20px] rounded-l-[12px] shadow-2xl duration-300 hover:bg-black hover:text-white'>+ Add food</button>
            </NavLink>
        </div>
    </header>
  )
}

export default Header