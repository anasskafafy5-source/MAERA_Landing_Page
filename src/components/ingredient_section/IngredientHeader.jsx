import { ingredientIntroduction } from "../../../data/ingredients";

export default function IngredientHeader() {
  return (
    <header className="max-w-3xl">
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-foreground-muted sm:text-xs">
        {ingredientIntroduction.label}
      </p>
      <h2
        id="ingredients-heading"
        className="mt-5 max-w-[13ch] text-[clamp(2.5rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.04em] text-balance"
      >
        {ingredientIntroduction.title}
      </h2>
      <p className="mt-6 max-w-xl text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
        {ingredientIntroduction.description}
      </p>
    </header>
  );
}
