import React, { useState } from "react";
import "./mainpage.css";
import Mealcard from "./Mealcard";

const Mainpage = () => {
  const [data, setData] = useState();
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const myfunc = async () => {
    if (search == "") {
      setMsg("Please Enter the dish for Knowing the recipe");
    } else {
      const get = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const jsonData = await get.json();
      // console.log(jsonData.meals);
      setData(jsonData.meals);
       setMsg("");
    }
  };
  // console.log(data);

  return (
    <>
      <h1 className="head">FOOD RECIPE APP</h1>
      <div className="conatiner">
        <div className="searchBar">
          <input type="text" placeholder="Enter dish" onChange={handleInput} />
          <button onClick={myfunc}>Seacrh</button>
        </div>

        <p className="para">{msg}</p>

        <div>
          <Mealcard details={data} />
        </div>
      </div>
    </>
  );
};

export default Mainpage;
