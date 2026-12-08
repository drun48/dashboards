import { BaseButtonTheme } from "./theme";
import { BaseButtonProps } from "./type";

export default function BaseButton({
  ui,
  leading,
  trailing,
  variant,
  disabled,
  children,
  type = "button",
  className,
  ...rest
}: BaseButtonProps) {
  const theme = BaseButtonTheme({ variant, disable: disabled });
  return (
    <button
      type={type}
      disabled={disabled}
      {...rest}
      className={theme.base({ class: [ui?.base, className] })}
    >
      <span className={theme.content({ class: ui?.content })}>
        {leading && (
          <span className={theme.leading({ class: ui?.leading })}>
            {leading()}
          </span>
        )}
        <span className={theme.label({ class: ui?.label })}>{children}</span>
        {trailing && (
          <span className={theme.trailing({ class: ui?.trailing })}>
            {trailing()}
          </span>
        )}
      </span>
    </button>
  );
}
