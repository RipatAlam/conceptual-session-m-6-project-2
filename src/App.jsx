
import { useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Cart from './Components/Cart/Cart'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Navbar from './Components/Navbar/Navbar'

const getModels = async() => {
  const res = await fetch('/public/models.json');
  return res.json();
}

const modelPromise = getModels();

function App() {

  const [activeTab, setActiveTab] = useState('models');
  const [carts, setCarts] = useState([]);
  

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Models" onClick={()=> (setActiveTab('models'))} defaultChecked />
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label={`Cart (${carts.length})`} onClick={()=> (setActiveTab('cart'))} />
      </div>

      {activeTab === 'models' ? <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}></Models> : null}
      {activeTab === 'cart' ? <Cart carts={carts} setCarts={setCarts}></Cart> : null}

      <Footer></Footer>
    </>
  )
}

export default App
