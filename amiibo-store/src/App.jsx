import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './basics/header/header';
import Footer from './basics/footer/footer';
import Card from "./Card";
import Cart from './Components/cart';
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    fetch("https://www.amiiboapi.com/api/amiibo/?type=figure")
      .then((response) => response.json())
      .then((data) => {
        const amiibosPrices = data.amiibo.map((amiibo) => ({
          ...amiibo,
          price: (Math.random() * 20 + 30).toFixed(2),
        }));
        setData(amiibosPrices);
        setVisible(amiibosPrices);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  function search(query) {
    const resultFilter = data.filter((amiibo) =>
      amiibo.name.toLowerCase().includes(query.toLowerCase())
    );
    setVisible(resultFilter);
  }

  const [cart, setCart] = useState([]);

  const addToCart = (amiibo) => {
    setCart((prevCart) => [...prevCart, amiibo]);
  };

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
        
          path="/"
          element={
            <div className="wrapper">
              {data.map((amiibo) => (
                <Card key={amiibo.id} amiibo={amiibo} addToCart={addToCart} />
              ))}
            </div>
          }
        />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;