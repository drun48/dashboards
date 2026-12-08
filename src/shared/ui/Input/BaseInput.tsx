import { useId } from "react";
import { BaseInputTheme } from "./theme";
import { InternalInputProps } from "./type";

export default function BaseInput({
  ui,
  themeInit = BaseInputTheme,
  leading,
  trailing,
  className,
  label,
  errorMessage,
  ...rest
}: InternalInputProps) {
  const theme = themeInit({ error: !!errorMessage });
  const generatedId = useId();
  return (
    <div className={theme.base({ class: [ui?.base, className] })}>
      <label
        htmlFor={generatedId}
        className={theme.label({ class: ui?.label })}
      >
        {label}
      </label>
      <div className={theme.containerInput({ class: ui?.containerInput })}>
        {leading && (
          <span className={theme.leading({ class: ui?.leading })}>
            {leading()}
          </span>
        )}
        <input
          {...rest}
          id={generatedId}
          className={theme.input({ class: ui?.input })}
        />
        {trailing && (
          <span className={theme.trailing({ class: ui?.trailing })}>
            {trailing()}
          </span>
        )}
      </div>
      {errorMessage && (
        <span className={theme.invalid({ class: ui?.invalid })}>
          {errorMessage}
        </span>
      )}
    </div>
  );
}
