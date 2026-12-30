import { useState } from "react";

export const ShareData = () => {
  const data = "Pune";
  const [myCity,setMyCity]=useState("")
  return (
    <div>
      <h1>ShareData...{myCity}</h1>
      <A d={data} />
      <B f={setMyCity} />
    </div>
  );
};

const A = ({ d }) => {
  return <div>This is A component..{d}</div>;
};

const B = ({f}) => {
  const city = "Bangalore";
  const handleClick=()=>{
     f(city)//setMyCity("Bangalore")//myCity="Bangalore"
  }
  return (
    <>
      <div>This is my B component</div>
      <button onClick={handleClick}>Click me</button>
    </>
  );
};
