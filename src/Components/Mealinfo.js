import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./Mealinfo.css";

const Mealinfo = () => {
  const { idMeal } = useParams();
  const [info, setInfo] = useState();
  console.log(idMeal);

  const getInfo = async () => {
    const get = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
    );
    const jsonData = await get.json();
    console.log(jsonData.meals[0]);
    setInfo(jsonData.meals[0]);
  };

  if (info != "") {
    getInfo();
  }

  return (
    <div>
      {!info ? (
        "Data not found"
      ) : (
        <div className="mealInfo">
          <img src={info.strMealThumb} alt="" />
          <div className="info">
            <h1>Recipe details</h1>
            <button>{info.strMeal}</button>
            <h3>Instructions</h3>
            <p>{info.strInstructions}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mealinfo;
