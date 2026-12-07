import BaseTable from "./BaseTable";
import { TablePaggionationProps } from "./type";

export default function TablePaggination<T extends Record<string, unknown>>(
  props: TablePaggionationProps<T>,
) {
  const { total, page, pageSize, onPageChange, data } = props;
  const footerRender = () => {
    return (
      <div>
        <div>
          <p>Показано {data.length} подключения</p>
        </div>
        <div>
          <div>
            <p>На странице</p>
            <input/>
          </div>
        </div>
      </div>
    );
  };
  return <BaseTable {...props}></BaseTable>;
}
