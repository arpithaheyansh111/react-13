import n,{ Parent as Parent123 } from "./components/ctop/CtoP"
import { ParentComponent } from "./components/ctop/PassDataFromCtoP"
import { Players } from "./components/Players"
import {Parent} from "./components/ptoc/Parent"
import { ProductsParent } from "./components/ptoc/Products/ProductsParent"
import { Counter } from "./components/state/Counter"

export const App=({name,age})=>{
  return <div>
    {/* App..{name}...{age}
    <Players/>
    <Parent/> */}
    {/* <ProductsParent/> */}
    {/* <ParentComponent/> */}
    {/* <Parent123/> */}
    <Counter/>
  </div>
}
