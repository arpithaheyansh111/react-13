import { Player } from "./Player";


export const Players = () => {
 const country="India"
  return (
    <div>
      <Player name="Sachin" loc="mumbai" mc={country} />
      <Player name="Dhoni" loc="Ranchi" mc={country}/>
      <Player name="Kohli" loc="Delhi" mc={country}/>
    </div>
  );
};


