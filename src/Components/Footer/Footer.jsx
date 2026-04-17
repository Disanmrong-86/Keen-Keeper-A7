import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <div className='bg-green-900 py-10 '>
            <div className=' text-center  mx-auto container mt-8'>
                <h2 className='text-3xl text-center text-white'>KeenKeeper</h2>
                <p className='text-white'>Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>

                <div className=' text-white mt-5'>
                    <p>Social Links</p>
                   <div className=' text-white flex justify-center gap-2'>
                     <span><FaInstagram  className='p-1 rounded-full text-2xl'></FaInstagram></span>
                    <span><FaFacebook className='p-1 rounded-full text-2xl '></FaFacebook></span>
                    <span><FaXTwitter className='p-1 rounded-full text-2xl'></FaXTwitter></span>
                   </div>
                </div>
            <br />
           <span className='border-gray-300'>
             <hr />
           </span>

       
            <div className='flex justify-between text-white mt-5'>
                <p>© 2026 KeenKeeper. All rights reserved.</p>
                <div className='flex gap-5'>
                    <p>Privacy Policy </p>
                    <p>Terms of Service</p>
                    <p>Cookies</p>
                </div>
            </div>
          
            </div>
        </div>
    );
};

export default Footer;