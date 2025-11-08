import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );

    setUserData(response.data);
    console.log(userData);
  };

  useEffect(
    function () {
      getData();
    },
    [index]
  );

  let printUserData = (
    <h3 className="text-gray-400  text-xs font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen overflow-auto  p-4 text-white">
      <div className="flex h-[82%] flex-wrap gap-4 p-2">{printUserData}</div>

      <div className="flex fixed left-1/3 justify-center items-center p-4 gap-4">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className=" cursor-pointer active:scale-95 bg-amber-400 m-4 text-black text-sm rounded font-semibold px-4 py-2"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
        >
          prev
        </button>
        <h4>page {index}</h4>
        <button
          className=" cursor-pointer active:scale-95 bg-amber-400 text-black text-sm rounded font-semibold px-4 py-2"
          onClick={() => {
            setIndex(index + 1);
            setUserData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
