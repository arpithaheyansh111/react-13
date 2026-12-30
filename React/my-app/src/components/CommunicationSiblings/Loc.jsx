export const Loc = ({gL}) => {
  const loc="mumbai"
  return (
   <button onClick={()=>gL(loc)}>Send Loc</button>//gL("mumbai")//setLoc("mumbai")//loc="mumbai"
  )
}
