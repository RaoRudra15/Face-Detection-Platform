import React from "react";

const Rank=({user})=>{
    // console.log(user);
    return (
        <div>
            <div className="white f3 bold">
                {`${user.name}, your current entry count is..  `}
            </div>
            <div className="white f1">

                {`${user.entries.entries}`}
            </div>
        </div>
    );
}

export default Rank;