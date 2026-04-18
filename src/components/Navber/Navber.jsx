import React from 'react';
import dolar  from '../../assets/dollar 1.png'
import logo from '../../assets/logo.png'

const Navber = () => {
    return (
<div className="navbar bg-base-100 shadow-sm container mx-auto">
  <div className="flex-none">
    {/* <button className="btn btn-square btn-ghost">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button> */}
  </div>
  <div className="flex-1">
    {/* <a className="btn btn-ghost text-xl">daisyUI</a> */}
    <img src={logo} alt="" />
  </div>
  <div className="flex-none">
    <button className="flex justify-between items-center gap-2 font-bold text-xl ">
     {/* <img src="/src/assets/dollar 1.png" alt="" /> */}
       0 Coin
     <img src={dolar} alt="" />
    </button>
  </div>
</div>
    );
};

export default Navber;