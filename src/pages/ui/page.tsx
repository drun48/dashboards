import { Sidebar } from "@/widgets/NavigationSidebar";
import Table from "@/shared/ui/Table/BaseTable";
import BaseInput from "@/shared/ui/Input/BaseInput";
import InputSearch from "@/shared/ui/Input/InputSearch";
import BaseButton from "@/shared/ui/Button/BaseButton";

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
      <div className="flex gap-2">
      <BaseInput placeholder="dsds4343433" label="dasdas"/>
      <InputSearch label="Поиск"/>
      <BaseInput placeholder="dsds4343433" label="dasdas" errorMessage="Ошибка"/>
      <BaseInput placeholder="dsds4343433" type='checkbox' label="dddddd" />
      </div>
      <div className="flex gap-2">
        <BaseButton>button 1</BaseButton>
        <BaseButton variant="secondary">button 2</BaseButton>
        <BaseButton variant="success">button 3</BaseButton>
        <BaseButton variant="error">button 4</BaseButton>
        <BaseButton disabled={true}>button 5</BaseButton>
      </div>
    </>
  );
}
