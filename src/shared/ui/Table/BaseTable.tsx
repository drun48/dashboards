import { TableTheme } from "./theme";
import { Props } from "./type";

const theme = TableTheme();

export default function BaseTable<T extends Record<string, unknown>>({
  columns,
  data,
  footerRender,
  renderCeils,
  ui,
}: Props<T>) {
  const renderRow = (row: T & { id: string | number }) => {
    return columns.map((column) => {
      const renderKey =
        `render${column.key.charAt(0).toUpperCase()}${column.key.slice(1)}` as keyof typeof renderCeils;
      const renderFunction = renderCeils?.[renderKey] as
        | ((value: T[typeof column.key], row: T) => React.ReactNode)
        | undefined;
      return renderFunction ? (
        renderFunction(row[column.key], row)
      ) : (
        <div
          key={String(column.key)}
          className={theme.cell({ class: ui?.cell })}
        >
          {String(row[column.key])}
        </div>
      );
    });
  };
  return (
    <div className={theme.base({ class: ui?.base })}>
      <div className={theme.header({ class: ui?.header })}>
        {columns.map((column) => (
          <div
            className={theme.headerCell({ class: ui?.headerCell })}
            key={String(column.key)}
          >
            {column.title}
          </div>
        ))}
      </div>
      {data.map((row) => (
        <div key={row.id} className={theme.row({ class: ui?.row })}>
          {renderRow(row)}
        </div>
      ))}
      <div className={theme.footer({ class: ui?.footer })}>
        {footerRender && footerRender()}
      </div>
    </div>
  );
}
