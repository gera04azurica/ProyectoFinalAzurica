import cartIcon from "../../assets/carrito.png";

export const CartWidget = () => {
  return (
    <img src={cartIcon} alt="Carrito de compras" style={{ height: "30px", cursor: "pointer" }} />
  );
};
