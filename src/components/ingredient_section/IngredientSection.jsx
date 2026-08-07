import { ingredients } from "../../../data/ingredients";
import IngredientHeader from "./IngredientHeader";
import IngredientItem from "./IngredientItem";

export default function IngredientSection() {
  return (
    <section
      id="ingredients"
      aria-labelledby="ingredients-heading"
      className="overflow-clip bg-background-secondary py-28 sm:py-36 lg:py-48"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-10 lg:px-16 xl:px-20">
        <IngredientHeader />

        <div className="mt-20 space-y-28 sm:mt-28 sm:space-y-36 lg:mt-40 lg:space-y-52">
          {ingredients.map((ingredient, index) => (
            <IngredientItem
              key={ingredient.id}
              ingredient={ingredient}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
