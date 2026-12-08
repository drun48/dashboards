import BaseInput from "./BaseInput";
import { BaseInputProps } from "./type";
import SearchIcon from "@/shared/assets/icons/search.svg";
import { SearchInputTheme } from "./theme";

export default function InputSearch(porps: Omit<BaseInputProps, "leading">) {
  return <BaseInput {...porps} leading={() => <SearchIcon />} themeInit={SearchInputTheme} />;
}
