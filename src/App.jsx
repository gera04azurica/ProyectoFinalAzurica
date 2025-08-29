import "./firebaseConfig";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Componentes/Navbar/Navbar";
import Footer from "./Componentes/Footer/Footer";
import ItemListContainer from "./Componentes/pages/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./Componentes/pages/ItemDetailContainer/ItemDetailContainer";
import Pagina404 from "./Componentes/pages/Pagina404/Pagina404";
import Cart from "./Componentes/pages/Cart/Cart";
import Checkout from "./Componentes/pages/checkout/checkout";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:nombre" element={<ItemListContainer />} />
        <Route path="/detalle/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<Pagina404 />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;





