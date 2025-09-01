import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Data from "/Data.js";

const root = createRoot(document.getElementById("root"));
function RecipeCard() {
  return (
    <>
      <header className="mainhead">Recipe Menu Card</header>
      <div className="recipe-container">
        {Data.map((item, id) => (
          <RecipeCard item={item} id={id} />
        ))}
      </div>
    </>
  );
}
root.render(<RecipeCard />);
