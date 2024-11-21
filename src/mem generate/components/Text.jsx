import { useState } from "react";
import Draggable from "react-draggable";

const Text = () => {
  const [editMode, setEditMode] = useState(false);
  const [val, setValue] = useState("Double clicked to edit");
  return (
    <Draggable>
      {editMode ? (
        <input
          value={val}
          onDoubleClick={() => setEditMode(false)}
          onChange={(e) => setValue(e.target.value)}
        />
      ) : (
        <h3 onDoubleClick={() => setEditMode(true)}>{val}</h3>
      )}
    </Draggable>
  );
};

export default Text;
