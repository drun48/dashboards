import { TPropsWithUi } from "@/shared/types/TPropsWithUi";
import { BaseButtonTheme } from "./theme";
import { VariantProps } from 'tailwind-variants';

export type BaseButtonProps = TPropsWithUi<
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
        leading?: () => React.ReactNode;
        trailing?: () => React.ReactNode,
        variant?: Exclude<VariantProps<typeof BaseButtonTheme>['variant'], "disable">;
    },
    typeof BaseButtonTheme
>;