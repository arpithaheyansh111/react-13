import { ParentC } from "./components/CommunicationSiblings/ParentC"
import { ShareData } from "./components/CommunicationSiblings/ShareDataBnSiblings/ShareData"
import n,{ Parent as Parent123 } from "./components/ctop/CtoP"
import { ParentComponent } from "./components/ctop/PassDataFromCtoP"
import { Players } from "./components/Players"
import {Parent} from "./components/ptoc/Parent"
import { ProductsParent } from "./components/ptoc/Products/ProductsParent"
import EcommerceComp from "./components/shoppingCart/ECommerceComp"
import { ChangeName } from "./components/state/ChangeName"
import { Counter } from "./components/state/Counter"
import { ShoppingCart } from "./components/state/ShoppingCart"

export const App=()=>{
  return <div>
    {/* App..{name}...{age}
    <Players/>
    <Parent/> */}
    {/* <ProductsParent/> */}
    {/* <ParentComponent/> */}
    {/* <Parent123/> */}
    {/* <Counter/> */}
    {/* <ChangeName/> */}
    {/* <ShoppingCart/> */}
    <EcommerceComp/>
    {/* <ParentC/> */}
    {/* <ShareData/> */}
  </div>
}
