import { storyIntroduction } from "../../../data/story";

export default function StorySectionHeader() {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-foreground-muted sm:text-xs">
        {storyIntroduction.label}
      </p>
      <h2
        id="story-heading"
        className="mt-5 text-[clamp(2.5rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.04em] text-balance"
      >
        {storyIntroduction.title}
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
        {storyIntroduction.description}
      </p>
    </header>
  );
}
