import { Fragment } from "react";

export const Parent = () => {
    const getData=(data)=>{
    console.log(data,"parent")
    }
  return (
    <>
      <div> This is Parent Component</div>
      <Child fn={getData} />
    </>
  );
};

const Child = ({fn}) => {
  const obj = {
    name: "sachin",
    runs: 20,
  };
  const handleClick = () => {
    fn(obj)
  };
  return (
    <div>
      Child component.....
      <button onClick={handleClick}>Send data to Parent</button>
    </div>
  );
};


const name="Dhoni"
export default name