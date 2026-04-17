import React, { useState } from 'react';
import { FriendsContext } from './FriendContext';

const FriendsProvider = ({children}) => {
    const [friends,setFriends] = useState([]);
    const [call,setCall] = useState([]);
    const [text,setText] = useState([])
    const [videocall,setVideocall] = useState([])
    const data = {
        friends,
        setFriends,
        text,
        setText,
        videocall,
        setVideocall,
        call,setCall
    }
    return (
        <FriendsContext.Provider value={data}>
            {children}
            </FriendsContext.Provider>
    );
};

export default FriendsProvider;