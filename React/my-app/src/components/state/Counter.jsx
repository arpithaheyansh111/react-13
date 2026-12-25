import { useState } from "react"//hook

export const Counter = () => {
    // let count=0;
    // const handleClick=()=>{
    //    count=count+1;
    //    console.log(count,"count")
    // }
    const [count,setCount]=useState(0)
    const handleClick=()=>{
        setCount(count+1)
    }
  return (
    <div>
        <button onClick={handleClick}>Inc Count...{count}</button>
    </div>
  )
}
