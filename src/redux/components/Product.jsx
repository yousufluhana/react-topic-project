import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useDispatch } from "react-redux";

import { addItem } from "../react-redux/slices/cartSlice";

const Product = (props) => {
  const dispatch = useDispatch();
  return (
    <Card style={{ width: "18rem", margin: "5px" }}>
      <Card.Img variant="top" src={props.product.image} />
      <Card.Body>
        <Card.Title>{props.product.productName}</Card.Title>
        <Card.Text>{props.product.price}</Card.Text>
        <Button
          onClick={(e) =>
            dispatch(
              addItem({
                name: props.product.productName,
                price: props.product.price,
              })
            )
          }
          variant="primary"
        >
          Add To Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Product;
