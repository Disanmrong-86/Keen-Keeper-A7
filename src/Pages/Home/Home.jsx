import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Status from '../../Components/Status/Status';
import Allfriends from '../../Components/AllFriends/Allfriends';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Status></Status>
            <Allfriends></Allfriends>
        </div>
    );
};

export default Home;