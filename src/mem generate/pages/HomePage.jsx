import { getMem } from "../api/getMem";
import MemCard from "../components/Card";
import { useEffect, useState } from "react";

const HomePage = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    getMem().then((data) => {
      setData(data.data.memes);
      //   console.log(data.data.memes);
    });
  }, []);

  return (
    <div className="row">
      {data ? (
        data.map((mem) => (
          <MemCard key={mem.id} id={mem.id} name={mem.name} url={mem.url} />
        ))
      ) : (
        <></>
      )}
    </div>
  );
};

export default HomePage;
