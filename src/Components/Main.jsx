import React, {useEffect, useRef} from 'react'
import IngredientsList from './IngredientsList'
import Recipe from './Recipe'

export default function Main () {

    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState("")
    const recipeSection= React.useRef(null)
    const ingredientSubmit = React.useRef(null)

    const ingredientList = ingredients.map((ingredient, index) => {
        return(
            <li key={index}>{ingredient}</li>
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


    function addIngredient(event) {
        event.preventDefault()
        const formData = new FormData(event.target)
        const newIngredient = formData.get("ingredient")
        setIngredients(prev => [...prev, newIngredient])
        event.target.reset()
        ingredientSubmit.current.focus()
    }

    useEffect(() => {
        if (recipe !== "") {
            recipeSection.current.scrollIntoView({
                behavior: "smooth"
            })
        }
    }, [recipe])

    return (
            <main>
                <form
                    onSubmit={addIngredient}
                    className="ingredient-form">
                        <input
                            type="text"
                            placeholder="e.g. Oregano"
                            aria-label="Add ingredient"
                            name="ingredient"
                            ref={ingredientSubmit}
                        />
                    <button>Add ingredient</button>
                </form>
                    {ingredients.length > 0 &&
                        <IngredientsList
                            ref={recipeSection}
                            ingredients={ingredients}
                            ingredientList={ingredientList}
                            fetchRecipe={() => fetchRecipe(ingredients)}
                        />}
                {recipe && <Recipe recipe={recipe} />}
            </main>
            )
}