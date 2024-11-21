const Square = (props) => {
  return (
    <h3
      onClick={props.onClick}
      style={{
        border: "1px solid",
        height: "100px",
        width: "80%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      className="square"
    >
      {props.value}
    </h3>
  );
};

export default Square;
