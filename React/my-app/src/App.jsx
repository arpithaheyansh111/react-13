import { Players } from "./components/Players"
import Parent from "./components/ptoc/Parent"

export const App=({name,age})=>{
  return <div>
    App..{name}...{age}
    <Players/>
    <Parent/>
  </div>
}
