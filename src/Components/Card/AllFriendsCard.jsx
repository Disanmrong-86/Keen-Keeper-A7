import React from 'react';
import { Link } from 'react-router';

const AllFriendsCard = ({all}) => {
    
    return (
        <Link to={`/home/${all.id}`} className=' card shadow text-center py-5'>
            <img src={all.picture} alt={all.name} className='w-[100px] h-[100px] rounded-full mx-auto' />
            <h2>{all.name}</h2>
            <p>{all.days_since_contact}d ago</p>
            <div className='flex gap-3 justify-center'>
                {
                    all.tags.map((tag,ind)=> <div className='bg-green-100 text-green-900 p-1.5  rounded-3xl  gap-2' key={ind}> {tag}</div>)
                }
            </div>
           <div className={` mt-3 w-[90px]  mx-auto p-1 text-center rounded-3xl text-white ${all.status === 'overdue' ? "bg-red-500": 
           all.status === 'on-track' ? "bg-green-900" : "bg-amber-500" }`}>
                {all.status}
           </div>
        </Link>
    );
};

export default AllFriendsCard;