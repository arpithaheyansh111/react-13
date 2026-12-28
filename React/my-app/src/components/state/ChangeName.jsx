import { useState } from "react"//hook

export const ChangeName = () => {
    // let name="Sachin"
   const [name,setName] =useState("Sachin")
    const handleChange=()=>{
        // name="Dhoni"
        setName("Dhoni")//name=Dhoni, re render the component
    }
  return (
    <div>
        <button onClick={handleChange}>ChangeName</button>
        <h1>{name}</h1>
    </div>
  )
}
