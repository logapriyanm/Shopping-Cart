import {BrowserRouter, Routes, Route} from "react-router-dom";
import Header from "./Components/Header";
import './App.css';
import Home from "./Components/Home";
import ViewCart from "./Components/ViewCart";
import { useState,createContext } from "react";
import { cartContext } from "./Components/cartContext";

function App() {
  const [cart, setCart] = useState([]);
  return (
    <>
    <cartContext.Provider value={{cart,setCart}}>
      <BrowserRouter>
     <Header cart={cart}/> 
     <div className="p-5 ">
       <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/Cart" element={<ViewCart  />}/>

       </Routes>
      </div> 
    
    </BrowserRouter>
    </cartContext.Provider>
    </>
  )
}

export default App
