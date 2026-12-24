import { ParentComponent } from "./components/ctop/PassDataFromCtoP"
import { Players } from "./components/Players"
import Parent from "./components/ptoc/Parent"
import { ProductsParent } from "./components/ptoc/Products/ProductsParent"

export const App=({name,age})=>{
  return <div>
    {/* App..{name}...{age}
    <Players/>
    <Parent/> */}
    {/* <ProductsParent/> */}
    <ParentComponent/>
  </div>
}
