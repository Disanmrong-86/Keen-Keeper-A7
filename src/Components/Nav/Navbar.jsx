import React from 'react';
import { FaHome } from 'react-icons/fa';
import { IoMdTime } from 'react-icons/io';
import { TfiStatsUp } from 'react-icons/tfi';
import { NavLink } from 'react-router';

const Navbar = () => {
    const links = <>
        <li><NavLink to={'/'} className={({ isActive }) => isActive ? " flex bg-green-900 text-white items-center p-2" : "p-2 items-center flex text-green-700"}> <FaHome /> Home</NavLink></li>
        <li><NavLink to={'timeline'} className={({ isActive }) => isActive ? "flex items-center bg-green-900 text-white p-2" : " p-2 items-center flex text-green-700"}><IoMdTime />TimeLine</NavLink></li>
        <li><NavLink to={'stats'} className={({ isActive }) => isActive ? " items-center flex bg-green-900 text-white p-2" : "p-2 items-center flex text-green-700"}> <TfiStatsUp />Stats</NavLink></li>
    </>
    return (
        <div className='shadow my-5'>
            <div className=' mt-5 container mx-auto flex items-center justify-between py-3 '>
                <div> <h2 className='font-bold text-3xl '>Keen<span className='text-green-400'>Keeper</span></h2></div>
                <ul className='flex gap-5'>
                    {links}
                </ul>
            </div>
        </div>
    );
};

export default Navbar;