import React,{useState} from 'react';
import './App.css';
import Navigation from './Component/Navigation/Navigation';
import Logo from './Component/Logo/Logo';
import ImageLinkForm from './Component/ImageLinkForm/ImageLinkForm'
import Rank from './Component/Rank/Rank'
import Effects from './Component/Effects/Effects'
import FaceRecognition from './Component/FaceRecognition/FaceRecognition';
import Signin from './Component/SignIn/Signin';
import Register from './Component/Register/Register'






function App(){


  const [input,setInput] =useState('');
  const [imageUrl,setImageUrl]=useState('');
  const [box,setBox]=useState({});
  const [route,setRoute]=useState('signin');
  const [isSignedIn,setIsSignedIn]=useState(false);
  const [user,setUser]=useState({
    id:"",
    name:"",
    email:"",
    password:"",
    entries:0,
    joined:""
  });

  // useEffect(()=>{
  //   const fetchedData= async ()=>{
  //     const res= await fetch('http://localhost:5000');
  //     const data=await res.json();
  //     console.log(data);
  //   }

  //   fetchedData();
  // },[]);

  const calculateFaceLocation=(data)=>{
    const clarifaiFace=data.outputs[0].data.regions[0].region_info.bounding_box;
    const image=document.getElementById('inputImage');
    const width=Number(image.width);
    const height=Number(image.height);
    return{
      leftCol:clarifaiFace.left_col*width,
      topRow:clarifaiFace.top_row*height,
      rightCol:width-(clarifaiFace.right_col*width),
      bottomRow:height-(clarifaiFace.bottom_row*height),
    }
  }

  const loadUser=(user)=>{
    setUser(user);
  }


  const onInputChange=(event)=>{
    setInput(event.target.value);
  }

  const onButtonSubmit = () => {
    setImageUrl(input);

    fetch("http://localhost:5000/api/face-detect", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imageUrl: input }),
  })
    .then(res => res.json())
    .then(data => {
      if(data){
        (
          async()=>{
            const res=await fetch('http://localhost:5000/image',{
              method:"put",
              headers:{'Content-type':'application/json'},
              body:JSON.stringify({
                id:user.id
              })
            });
            const data=await res.json();
            const temp={...user,...{entries:data}};
            setUser(temp);
          }
        )();
      }
      setBox(calculateFaceLocation(data));
    })
    .catch(err => console.log(err));
  };

  const onRouteChange=(route)=>{
    if(route==='signout'){
      setImageUrl('');
      setIsSignedIn(false);
    }else if(route==='home'){
      setIsSignedIn(true);
    }
    setRoute(route);
  }

  return(
    <div className="App pa3">
      <Effects/>
      <div style={{display:'flex', justifyContent:'space-between'}}>
        <Logo/>
        <Navigation onRouteChange={onRouteChange} isSignedIn={isSignedIn}/>
      </div>
      {route==='home'
      ?<div>
      <Rank user={user}/>
      <ImageLinkForm onInputChange={onInputChange} onButtonSubmit={onButtonSubmit} />
      <FaceRecognition box={box} imageUrl={imageUrl}/>
      </div>
      :(
        route==='signin'
        ?<div className="signin-container">
          <Signin onRouteChange={onRouteChange}/>
        </div>
        :
        <div className="signin-container">
          <Register onRouteChange={onRouteChange} loadUser={loadUser}/>
        </div>
      )
      }
    </div>
  );
}

export default App;
