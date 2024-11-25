import Alert from "react-bootstrap/Alert";
import { useSelector } from "react-redux";
import { getItemSelector } from "../react-redux/slices/cartSlice";

const Cart = () => {
  const items = useSelector(getItemSelector);
  console.log(items);
  const totalPrice = items.reduce((a, b) => a + b.price, 0);

  return (
    <Alert variant="secondary">
      Totall items {items.length} (Rs.{totalPrice})/-
    </Alert>
  );
};

export default Cart;
