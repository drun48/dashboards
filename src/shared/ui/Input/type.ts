import { TPropsWithUi } from "@/shared/types/TPropsWithUi";
import { BaseInputTheme } from "./theme";

export type InputThemeSlots = ReturnType<typeof BaseInputTheme>;

export type BaseInputProps = TPropsWithUi<
    React.InputHTMLAttributes<HTMLInputElement> & {
        leading?: () => React.ReactNode;
        trailing?: () => React.ReactNode;
    },
    typeof BaseInputTheme
>;

export type InternalInputProps = BaseInputProps & {
    theme?: InputThemeSlots;
};