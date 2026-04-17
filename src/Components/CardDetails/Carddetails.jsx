import React, { useContext } from 'react';
import { useParams } from 'react-router';

import { HashLoader } from 'react-spinners';
import { FiPhoneCall } from 'react-icons/fi';
import {  FiMessageSquare, FiVideo, FiClock, FiArchive, FiTrash2 } from "react-icons/fi";
import { FriendsContext } from '../../Context/FriendContext';
import { toast } from 'react-toastify';
import useFriends from '../../Hooks/useFriens';

const Carddetails = () => {
    const { id } = useParams()
    console.log(id)
    const { allFriends, loading } = useFriends();
    const expectedFriends = allFriends.find((all) => all.id == id)
    console.log(expectedFriends)
    if (loading) {
        return (
            <div className="h-[60vh] flex justify-center items-center">
                <HashLoader color="green" />
            </div>
        )
    }
const { friends , setFriends , text, setText, videocall, setVideocall, call,setCall } = useContext(FriendsContext)

 const handleFriendsCall =()=> {
    setFriends([...friends,expectedFriends])
    setCall([...call,expectedFriends])
    toast.success(`${expectedFriends.name} is Call `);

 } 
 const handleFriendsText =()=> {
    setFriends([...friends,expectedFriends])
    setText([...text,expectedFriends])
    toast.success(`${expectedFriends.name} isText `);

 } 
 const handleFriendsVideocall =()=> {
    setFriends([...friends,expectedFriends])
    setVideocall([...videocall,expectedFriends])
    toast.success(`${expectedFriends.name} is Videocall `);

 } 

    return (
       

 <div className='container mx-auto mt-12 p-4 max-w-5xl'>
            {/* Main Outer Card Container */}
            <div className='grid grid-cols-5  rounded-lg  bg-white shadow-sm'>
                
                {/* Left Column (Span 2) - Profile & Actions */}
                <div className='col-span-2   flex flex-col'>
                    {/* Profile Section */}
                    <div className='p-8 text-center space-y-3 border-b shadow border-gray-200 '>
                        <img 
                            src={expectedFriends.picture} 
                            alt={expectedFriends.name} 
                            className='w-20 h-20 rounded-full mx-auto object-cover border' 
                        />
                        <h3 className='text-xl font-bold text-gray-800'>{expectedFriends.name}</h3>
                        
                        {/* Overdue Badge */}
                        <div className="bg-red-500 text-white text-[10px] px-3 py-0.5 rounded-full w-fit mx-auto font-bold uppercase">
                            {expectedFriends.status}
                        </div>
                        
                        {/* Family/Tags Badge */}
                        <div className='flex  gap-2 justify-center'>
                            {expectedFriends.tags.map((tag, ind) => (
                                <span key={ind} className='bg-green-100 text-green-700 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase'>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <p className='italic text-gray-500 text-sm'>"{expectedFriends.bio}"</p>
                        <p className='text-xs text-gray-400'>Preferred: {expectedFriends.email}</p>
                    </div>

                    {/* Left Bottom Actions */}
                    <div className='bg-white'>
                        <button className='w-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 border-b border-gray-100 hover:bg-gray-50 shadow'>
                            <FiClock /> Snooze 2 Weeks
                        </button>
                        <button className='w-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 border-b border-gray-100 hover:bg-gray-50 shadow'>
                            <FiArchive /> Archive
                        </button>
                        <button className='w-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50 shadow'>
                            <FiTrash2 /> Delete
                        </button>
                    </div>
                </div>

                {/* Right Column (Span 3) - Metrics & Interaction */}
                <div className='col-span-3 flex flex-col'>
                    
                    {/* Stats Row */}
                    <div className='grid grid-cols-3 border-b border-gray-200'>
                        <div className='p-6 text-center border-r border-gray-100'>
                            <h2 className='font-bold text-3xl  text-green-900'>{expectedFriends.days_since_contact}</h2>
                            <p className='text-[11px] text-gray-500 mt-1 uppercase'>Days Since Contact</p>
                        </div>
                        <div className='p-6 text-center border-r border-gray-100'>
                            <h2 className='font-bold text-green-900 text-3xl '>{expectedFriends.goal}</h2>
                            <p className='text-[11px] text-gray-500 mt-1 uppercase'>Goal (Days)</p>
                        </div>
                        <div className='p-6 text-center'>
                            <h2 className='font-bold text-2xl text-green-800'>{expectedFriends.next_due_date}</h2>
                            <p className='text-[11px] text-gray-500 mt-1 uppercase'>Next Due</p>
                        </div>
                    </div>

                    {/* Relationship Goal Row */}
                    <div className='p-6 border-b border-gray-200 flex justify-between items-center'>
                        <div>
                            <h4 className='text-gray-700 font-bold text-sm'>Relationship Goal</h4>
                            <p className='text-gray-500 text-sm mt-1'>Connect every <span className='font-bold text-gray-800'>{expectedFriends.goal} days</span></p>
                        </div>
                        <button className='px-4 py-1 text-xs bg-gray-100 border border-gray-200 rounded font-bold text-gray-600 hover:bg-gray-200'>Edit</button>
                    </div>

                    {/* Quick Check-In Row */}
                    <div className='p-6 flex-grow'>
                        <h4 className='text-gray-700 font-bold text-sm mb-4'>Quick Check-In</h4>
                        <div className='grid grid-cols-3 gap-4'>
                            <button onClick={handleFriendsCall} className='cursor-pointer border border-gray-200 text-center py-4 rounded-lg hover:shadow-md transition-shadow flex flex-col items-center gap-1'>
                                <FiPhoneCall className='text-xl text-green-700' />
                                <span className='text-xs font-medium text-green-900 '>Call</span>
                            </button>
                            <button onClick={handleFriendsText} className='cursor-pointer border border-gray-200 text-center py-4 rounded-lg hover:shadow-md transition-shadow flex flex-col items-center gap-1'>
                                <FiMessageSquare className='text-xl text-green-700' />
                                <span className='text-xs font-medium text-green-900'>Text</span>
                            </button>
                            <button onClick={handleFriendsVideocall} className='cursor-pointer border border-gray-200 text-center py-4 rounded-lg hover:shadow-md transition-shadow flex flex-col items-center gap-1'>
                                <FiVideo className='text-xl text-green-700' />
                                <span className='text-xs font-medium  text-green-900'>Video</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>

       
    );
};


export default Carddetails;