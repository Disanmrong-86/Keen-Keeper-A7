import React, { useEffect, useState } from 'react';

const useFriends = () => {
const [allFriends,setAllFriends] = useState([])
const [loading,setLoading] = useState(true)
useEffect(()=> {
 const fetchData = async () =>{
    const res = await fetch('/friendsData.json')
    const data = await res.json();

    setTimeout(()=> {

        setAllFriends(data)
        setLoading(false)
    },2000)
 };
 fetchData()
},[])
    return{allFriends,loading}
};

export default useFriends;