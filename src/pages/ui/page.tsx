import { Sidebar } from "@/widgets/NavigationSidebar";
import Table from "@/shared/ui/Table/BaseTable";
import BaseInput from "@/shared/ui/Input/BaseInput";
import InputSearch from "@/shared/ui/Input/InputSearch";

export default function UIPage() {
  const data = [
    { id: 1, name: "John Doe", age: 30, email: "test@mail.ru" },
    { id: 2, name: "John Doe", age: 30, email: "test@mail.ru" },
    { id: 3, name: "John Doe", age: 30, email: "test@mail.ru" },
    { id: 4, name: "John Doe", age: 30, email: "test@mail.ru" },
  ];

  const columns: { title: string; key: keyof (typeof data)[0] }[] = [
    { title: "Name", key: "name" },
    { title: "Age", key: "age" },
    { title: "Email", key: "email" },
  ];
  return (
    <>
      {/* <Sidebar /> */}
      <Table columns={columns} data={data} />
      <BaseInput placeholder="dsds4343433" />
      <InputSearch />
    </>
  );
}
