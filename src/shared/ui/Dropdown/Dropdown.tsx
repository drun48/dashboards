import { Props } from "./type";
import { DropdownTheme } from "./theme";

const theme = DropdownTheme();

export default function Dropdown({ list, ui }: Props) {
  return (
    <div className={theme.base({ class: ui?.base })}>
      {list?.map(({ icon, label, onSelect, ui: uiItem }) => (
        <div
          className={theme.item({ class: [ui?.item, uiItem?.item] })}
          key={label}
          onClick={onSelect}
        >
          {icon && (
            <div className={theme.icon({ class: [ui?.icon, uiItem?.icon] })}>
              {icon}
            </div>
          )}
          <span className={theme.label({ class: [ui?.label, uiItem?.label] })}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
