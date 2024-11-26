import { createRef, useState } from "react";
import { Button } from "react-bootstrap";
import { exportComponentAsJPEG } from "react-component-export-image";
import { useSearchParams } from "react-router-dom";
import Text from "../components/Text";

const EditPage = () => {
  const memRef = createRef();
  const [count, setCount] = useState(0);
  const [params] = useSearchParams();
  // console.log(params.get("url"));

  const addText = () => {
    setCount(count + 1);
  };

  return (
    <>
      <div ref={memRef} className="mem">
        <img src={params.get("url")} style={{ width: "300px" }} alt="" />
        <p></p>
        {Array(count)
          .fill(0)
          .map((e) => (
            <Text />
          ))}
      </div>
      <Button onClick={addText}>Add Text</Button>
      <Button onClick={() => exportComponentAsJPEG(memRef)}>Save</Button>
    </>
  );
};

export default EditPage;
