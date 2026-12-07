import { TPropsWithUi } from "@/shared/types/TPropsWithUi";
import { TableTheme } from "./theme";

export type KeyColumn<T extends Record<string, unknown>> = Extract<keyof T, string>;

export type Props<T extends Record<string, unknown>> = TPropsWithUi<
    {
        columns: { title: string; key: KeyColumn<T> }[];
        data: Array<T & { id: string | number }>;
        footerRender?: () => React.ReactNode;
        renderCeils?: {
            [K in KeyColumn<T> as `render${Capitalize<K & string>}`]?: (
                value: T[K],
                row: T,
            ) => React.ReactNode;
        };
    },
    typeof TableTheme
>;