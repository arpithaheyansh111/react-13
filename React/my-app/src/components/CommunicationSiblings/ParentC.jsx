import { useState } from "react"
import { Loc } from "./Loc"
import { Name } from "./Name"
import { PrintNameLoc } from "./PrintNameLoc"

export const ParentC = () => {
  const [name,setName]=useState("")
  const [loc,setLoc]=useState("")
  return (
    <div>
        <Name gN={setName}/>
        <Loc gL={setLoc}/>
        <PrintNameLoc name={name} location={loc}/>
    </div>
  )
}
