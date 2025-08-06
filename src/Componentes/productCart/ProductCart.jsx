import {link} from  "react-router";

const ProductCart = ({product}) => {
    const {id, nombre, precio, imagen} = product;
    return (
            <div className="product-card">
              <h2> {nombre}</h2>     
              <h2> {descripcion} </h2>
              <img src={imagen} alt={nombre} />
              <p>Precio: ${precio}</p>
              <link to="`/detalle/${id}`"> Ir al detalle</link>            
            </div>
            );
};   
export default ProductCart;