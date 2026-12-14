
import {createRoot} from "react-dom/client"


const root=createRoot(document.getElementById("root"))

const Hellow =()=>{
  return <div>Hellow component</div>
}

const App=()=>{
  return <div>This is the first component<Hellow/></div>
}

root.render(<App/>)


