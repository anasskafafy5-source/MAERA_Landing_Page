export default function ContactField({
  error,
  label,
  multiline = false,
  name,
  ...controlProps
}) {
  const errorId = `${name}-error`;
  const className = `w-full border-b bg-transparent px-0 py-3 text-base text-foreground outline-none transition-colors placeholder:text-foreground-muted/60 focus:border-accent ${
    error ? "border-danger" : "border-border"
  }`;
  const sharedProps = {
    id: name,
    name,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className,
    ...controlProps,
  };

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[0.65rem] font-medium uppercase tracking-[0.22em] text-foreground-muted"
      >
        {label}
      </label>
      {multiline ? (
        <textarea {...sharedProps} className={`${className} resize-y`} />
      ) : (
        <input {...sharedProps} />
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm leading-6 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
