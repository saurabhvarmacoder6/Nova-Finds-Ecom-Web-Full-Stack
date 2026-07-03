

import Navbar from "./component/Navbar"
import { Routes, Route } from "react-router-dom"
import Wishlist from "./component/Wishlist"
import Profile from "./component/Profile"
import Cart from "./component/Cart"
import Home from "./component/Home"

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App;
