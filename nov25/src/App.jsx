import React, { lazy, Suspense } from 'react'

const Home=lazy(()=>import("./Home"))
const Cart=lazy(()=>import("./Cart"))
const Admin=lazy(()=>import("./Admin"))

import { useState } from 'react'



function App() {
  const [count, setCount] = useState(0)
  const [page,setpage]=useState("home")
  
  return (
    <>
      <h1>My Application</h1>
      <button onClick={()=>setpage("Home")}>Home</button>
      <button onClick={()=>setpage("Cart")}>Cart</button>
      <button  onClick={()=>setpage("Admin")}>Admin</button>

      <Suspense fallback={<h1>Loading ...</h1>}>
      {/* what all shall be shown on the system when things are being download from backend to frontedn */}
      {page=="Home" && <Home />}
      {page=="Cart" && <Cart />}
      {page=="Admin" && <Admin />}
      </Suspense>
    </>
  )
}

export default App
