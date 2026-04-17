import React, { useContext, useEffect, useState } from 'react';
import { FriendsContext } from '../../Context/FriendContext';
import callImg from '../../assets/call.png'
import textImg from '../../assets/text.png'
import videoImg from '../../assets/video.png'


const TimeLine = () => {
    const {  text,  videocall,  call } = useContext(FriendsContext)
       const [sortingType, setSortingType] = useState('all');
    console.log(sortingType)
    
    const combinedData = [
        ...call.map(item => ({...item,type:'call',icon:callImg})),
        ...text.map(item => ({...item,type:'text',icon:textImg})),
        ...videocall.map(item => ({...item,type:'video',icon:videoImg}))
    ]
    const [filterData,setFilterData] = useState(combinedData)
    useEffect(()=> {
        if (sortingType === 'all') {
            setFilterData(combinedData);
        } else {const filtered = combinedData.filter(item => item.type === sortingType );
        setFilterData(filtered)}
    },[sortingType,call,text,videocall])
    return (
        <div className='container mx-auto'>
              <div className='flex justify-center my-3'>
                <div className='dropdown dropdown-start'>
                    <div tabIndex={0} role='button' className='btn m-1'>Sort By {sortingType} </div>
                    <ul tabIndex='-1' className='dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2'>
                        <li onClick={()=> setSortingType('call')}><a>call</a></li>
                        <li onClick = {() => setSortingType('text')}><a>text</a></li>
                        <li onClick = {() => setSortingType('video')}><a>Video</a></li>
                        <li onClick = {() => setSortingType('all')}><a>All</a></li>
                    </ul>
                </div>
            </div>
            {
                filterData.length === 0 ? (
                    <h2 className='font-bold text-4xl text-center my-5'>No Friends found !</h2>
                ) : (
                    <div>
                        {filterData.map((activity,ind)=> (
                            <div key={ind} className='border-b shadow mb-2 p-3'>
                                <div className='flex items-center gap-4'>
                                    <div>
                                        <img src={activity.icon} className='h-10 w-10 ' alt={activity.type} />
                                    </div>

                                    <div>
                                        <h3>{activity.type}with <span className='text-green-700'>{activity.name}</span></h3>
                                    </div>

                                </div>
                                <div>
                                    <p>{new Date().toLocaleDateString('en-US',{
                                        day:'numeric',
                                        month:'long',
                                        year:'numeric'
                                    })}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            }
            
        </div>
    );
};

export default TimeLine;