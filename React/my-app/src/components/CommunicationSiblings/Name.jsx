export const Name = ({gN}) => {
  const name="Sachin"
  return (
    <div>
      <button onClick={()=>gN(name)}>Send Name</button>
    </div>
  )
}
