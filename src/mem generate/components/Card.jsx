import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

const MemCard = (props) => {
  const navigate = useNavigate();
  return (
    <div>
      <Card style={{ width: "18rem", margin: "10px" }}>
        <Card.Img variant="top" src={props.url} />
        <Card.Body>
          <Card.Title>{props.name}</Card.Title>
          <Card.Text>
            Some quick example text to build on the card title and make up the
            bulk of the card's content.
          </Card.Text>
          <Button
            variant="primary"
            onClick={() => navigate(`/edit?url=${props.url}`)}
          >
            Edit
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default MemCard;
