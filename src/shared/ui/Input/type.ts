import { TPropsWithUi } from "@/shared/types/TPropsWithUi";
import { BaseInputTheme } from "./theme";

export type InputThemeInit = (
    ...args: Parameters<typeof BaseInputTheme>
) => ReturnType<typeof BaseInputTheme>;

export type BaseInputProps = TPropsWithUi<
    React.InputHTMLAttributes<HTMLInputElement> & {
        leading?: () => React.ReactNode;
        trailing?: () => React.ReactNode;
        label?: string,
        errorMessage?: string,
    },
    typeof BaseInputTheme
>;

export type InternalInputProps = BaseInputProps & {
    themeInit?: InputThemeInit;
};