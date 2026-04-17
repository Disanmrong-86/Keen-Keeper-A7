import React from 'react';

const Banner = () => {
    return (
        <div className='container mx-auto text-center'>
            <h2 className='text-4xl font-bold mb-5 mt-10'>Friends to keep close in your life</h2>
            <p className='text-gray-700'>
                Your personal shelf of meaningful connections. Browse, tend, and nurture the <br />
relationships that matter most.
            </p>
            <button className='bg-green-900 text-white py-1 px-3 mt-7'> + Add a Friend</button>
        </div>
    );
};

export default Banner;