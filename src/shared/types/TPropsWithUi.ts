import { ThemeUI } from "./ThemeUi";

export type TPropsWithUi<P, Th extends (...args: never[]) => Record<string, unknown>> = P & {
    ui?: ThemeUI<Th>;
};