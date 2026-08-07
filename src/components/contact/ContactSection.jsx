import { contactIntroduction } from "../../../data/contact";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="overflow-clip bg-background-secondary py-28 sm:py-36 lg:py-48"
    >
      <div className="mx-auto grid w-full max-w-[80rem] grid-cols-1 gap-y-20 px-6 sm:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-24 lg:px-16 xl:gap-x-32 xl:px-20">
        <div>
          <header className="max-w-xl">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-foreground-muted sm:text-xs">
              {contactIntroduction.label}
            </p>
            <h2
              id="contact-heading"
              className="mt-5 text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.04em] text-balance"
            >
              {contactIntroduction.title}
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
              {contactIntroduction.description}
            </p>
          </header>

          <ContactInfo />
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
