import React from "react";
import tachyons from 'tachyons'

const Navigation=({onRouteChange,isSignedIn})=>{
    return (
        isSignedIn?
            <nav style={{display: 'flex', justifyContent: 'flex-end' }}>
                <p
                onClick={()=>onRouteChange('signout')}
                className="f3 link dim black underline pa3 pointer">Sign Out</p>   
            </nav>
        :
           <nav style={{display: 'flex', justifyContent: 'flex-end' }}>
            <p
            onClick={()=>onRouteChange('signin')}
            className="f3 link dim black underline pa3 pointer">Sign-in</p> 
            <p
            onClick={()=>onRouteChange('Register')}
            className="f3 link dim black underline pa3 pointer">Register</p>  
            </nav>
    )
}

export default Navigation