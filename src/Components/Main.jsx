import React from 'react'
import IngredientsList from './IngredientsList'
import Recipe from './Recipe'

export default function Main () {

    const [ingredients, setIngredients] = React.useState([])
    const [recipeShown, setRecipeShown] = React.useState(false)
    const [recipe, setRecipe] = React.useState("")

    const ingredientList = ingredients.map((ingredient) => {
        return(
            <li key={ingredient}>{ingredient}</li>
        )
    })

    async function fetchRecipe(ingredients) {
        const res = await fetch("http://localhost:3001/recipe", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ingredients })
        })
        const data = await res.json()
        setRecipe(data.recipe)
    }

    async function toggleRecipeShown() {
        setRecipeShown(true)
        await fetchRecipe(ingredients)
    }

    function addIngredient (formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prev => [...prev, newIngredient])
    }

    return (
            <main>
                <form
                    action={addIngredient}
                    className="ingredient-form">
                        <input
                            type="text"
                            placeholder="e.g. Oregano"
                            aria-label="Add ingredient"
                            name="ingredient"
                        />
                    <button>Add ingredient</button>
                </form>
                    {ingredients.length > 0 && <IngredientsList
                                                ingredients={ingredients}
                                                ingredientList={ingredientList}
                                                toggleRecipeShown={toggleRecipeShown}
                                            />
                    }
                {recipeShown && <Recipe recipe={recipe} />}
            </main>
            )
}