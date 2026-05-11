import React from "react";

export default function IngredientsList(props) {

    return(
        <section>
            <h2>Your Ingredients:</h2>
            <ul className="ingredient-list"  aria-live="polite">{props.ingredientList}</ul>
            {props.ingredientList.length <= 3 ? "Add more ingredients" :
                <div ref={props.ref}
                     className="get-recipe-container">
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                    <button onClick={props.fetchRecipe}>Get a recipe</button>
                </div>}
        </section>
    )
}