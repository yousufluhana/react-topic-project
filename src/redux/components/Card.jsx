import { useSelector } from "react-redux";

const Card = () => {
  const count = useSelector((state) => state);

  return (
    <div>
      <h1>{count}</h1>
    </div>
  );
};

export default Card;
