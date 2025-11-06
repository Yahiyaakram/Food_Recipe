import "./App.css";
import Mainpage from "./Components/Mainpage";
import Mealinfo from "./Components/Mealinfo";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <BrowserRouter>
        {/* <Mainpage /> */}
        <Routes>
          <Route path="/" element = {<Mainpage />}/>
          <Route path="/:idMeal" element = {<Mealinfo />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
