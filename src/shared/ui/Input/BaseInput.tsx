import { BaseInputTheme } from "./theme";
import { InternalInputProps } from "./type";

const defaultTheme = BaseInputTheme();

export default function BaseInput({
  ui,
  theme = defaultTheme,
  leading,
  trailing,
  ...rest
}: InternalInputProps) {
  return (
    <div className={theme.base({ class: ui?.base })}>
      {leading && (
        <span className={theme.leading({ class: ui?.leading })}>
          {leading()}
        </span>
      )}
      <input {...rest} className={theme.input({ class: ui?.input })} />
      {trailing && (
        <span className={theme.leading({ class: ui?.leading })}>
          {trailing()}
        </span>
      )}
    </div>
  );
}
