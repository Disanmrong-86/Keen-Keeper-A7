import React from 'react';

const Status = () => {
    return (
        <div className='container mx-auto grid grid-cols-4 gap-5 mt-10  '>
            <div className='p-4 text-center shadow'>
                <h1 className='text-4xl text-green-900 font-semibold'>10</h1>
                <p>Total Friends</p>
            </div>
            <div className='p-4 text-center shadow'>
                <h1 className='text-4xl text-green-900 font-semibold'>3</h1>
                <p>On Track</p>
            </div>
            <div className='p-4 text-center shadow'>
                <h1 className='text-4xl text-green-900 font-semibold'>6</h1>
                <p>Need Attention</p>
            </div>
            <div className='p-4 text-center shadow'>
                <h1 className='text-4xl text-green-900 font-semibold'>12</h1>
                <p>Interactions This Month</p>
            </div>
        </div>
    );
};

export default Status;