import React, { useContext } from 'react';
import { FriendsContext } from '../../Context/FriendContext';
import useFriends from '../../Hooks/useFriens';
import { Legend, Pie, PieChart, Tooltip } from 'recharts';

// import { Legend, Pie, PieChart, Tooltip } from "recharts";


const Stats = () => {
      const { friends,call,text,videocall } = useContext(FriendsContext);
  const { allFriends} = useFriends();
  console.log(allFriends);


  const data = [
    { name: "text", value: text.length, fill: "#0088FE" },
    { name: "call", value: call.length, fill: "#FF8042" },
    { name: "video call", value: videocall.length,fill:"#FFBB28" }
  ];
    return (
        <div className=" my-10 shadow p-10 rounded-md border border-slate-300 container mx-auto">
      <h2 className="font-semibold text-3xl mb-16 text-center">
       Communication Stats
      </h2>
      <PieChart
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          margin: "auto",
          aspectRatio: 1,
        }}
        responsive
      >
        <Pie
          data={data}
          innerRadius="80%"
          outerRadius="100%"
          // Corner radius is the rounded edge of each pie slice
          cornerRadius="50%"
          fill="#8884d8"
          // padding angle is the gap between each pie slice
          paddingAngle={5}
          dataKey="value"
          isAnimationActive={true}
        />
        <Legend />
        <Tooltip />
      </PieChart>
    </div>
    );
};

export default Stats;