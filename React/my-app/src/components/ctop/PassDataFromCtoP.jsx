export const ParentComponent= () => {
    const getData=(country,state)=>{
        console.log(country,state,"Parent Component")
    }
  return (
    <div>
      <div>I'm Parent Component</div>
      <Child fn={getData} />
    </div>
  );
};

const Child = ({fn}) => {
  const country="India"
  const state="MP"
  const handleClick=()=>{
    fn(country,state)
  }
  return <div>I'm Child Component
    <button onClick={handleClick}>Send Data to Parent</button>
  </div>;
};
