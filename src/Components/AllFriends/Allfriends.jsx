import React from 'react';
import useFriends from '../../Hooks/useFriens';
import { HashLoader } from 'react-spinners';
import AllFriendsCard from '../Card/AllFriendsCard';

const Allfriends = () => {
    const {allFriends,loading} = useFriends();

    return (
        <div className='container mx-auto mt-10 space-y-4'>
            <h2 className='text-3xl font-bld'>Your Friends</h2>
            <div >
               {
               loading 
               ? 
               (
                  <div className='flex justify-center items-center' >
                     <HashLoader color='green'></HashLoader>
                  </div>):
                 (
                  <div className='grid grid-cols-4 gap-5 shadow rounded-2xl'>
                      {allFriends.map((all,ind)=>
                     {
                    return<AllFriendsCard key={ind} all={all}></AllFriendsCard>
                        } )}
                  </div>)
                }
            </div>
        </div>
    );
};

export default Allfriends;