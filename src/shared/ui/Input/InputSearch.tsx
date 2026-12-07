import BaseInput from "./BaseInput";
import { BaseInputProps } from "./type";
import SearchIcon from "@/shared/assets/icons/search.svg";
import { SearchInputTheme } from "./theme";

const theme = SearchInputTheme();

export default function InputSearch(porps: Omit<BaseInputProps, "leading">) {
  return <BaseInput {...porps} leading={() => <SearchIcon />} theme={theme} />;
}
