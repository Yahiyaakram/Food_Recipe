import "./Mealcard.css";
import React from "react";
import { NavLink } from "react-router-dom";

const Mealcard = ({ details }) => {
  console.log(details);

  return (
    <div className="meal">
      {!details
        ? " No items found "
        : details.map((items) => {
            return (
              <div className="mealimg">
                <img src={items.strMealThumb} alt="" />
                <p>{items.strMeal}</p>
                <NavLink to={`/${items.idMeal}`}>
                  <button>Recipe</button>
                </NavLink>
              </div>
            );
          })}
    </div>
  );
};

export default Mealcard;
