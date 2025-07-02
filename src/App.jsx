import { Navbar } from "./Componentes/Navbar/Navbar";
import { Footer } from "./Componentes/Footer/Footer";
import { ItemListContainer } from "./Componentes/ItemListContainer/ItemListContainer";

function App() {
  return (
    <div>
      <Navbar />
      <ItemListContainer mensaje="¡Bienvenido/a a Silea Beauty Store!" />
      <Footer />
    </div>
  );
}

export default App;
