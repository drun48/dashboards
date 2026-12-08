import { tv } from "tailwind-variants";

export const BaseInputTheme = tv({
    slots: {
        base: 'flex gap-3 items-center w-fit rounded-lg bg-panel text-text text-sm px-3 py-3.5',
        input: 'flex-1 placeholder:text-muted focus:outline-none bg-transparent',
        leading: 'size-4.5 shrink-0',
        trailing: 'size-4.5 shrink-0'
    }
})

export const SearchInputTheme = tv({
    extend: BaseInputTheme,
    slots: {
        base: "w-full max-w-80"
    },
});