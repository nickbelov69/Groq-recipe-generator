export default function Recipe(props) {
    return (
        <section>
            <h2>Chef Claude Recommends:</h2>
            <article className="suggested-recipe-container" aria-live="polite">
                <pre>{props.recipe}</pre>
            </article>
        </section>
    )
}