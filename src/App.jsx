import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import NavMenu from "./components/NavMenu";
import Hero from "./components/Hero";
import BestSelling from "./components/BestSelling";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart";
import Canvas from "./pages/Canvas";




function App() {
  return (
    <>
      <TopBar />
       <Header />
       <NavMenu />
      {/* <Hero/>
      <BestSelling/> */}
      <Routes>
        <Route path="/" element={<>
          <Hero />
          <BestSelling />
        </>} />

        <Route path="/category/:name" element={<Category />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/canvas" element={<Canvas />} />


      </Routes>
      <CartProvider/>
      <Footer />
    </>
  );
}

export default App;
