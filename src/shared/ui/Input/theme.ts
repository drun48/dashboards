import { tv } from "tailwind-variants";

export const BaseInputTheme = tv({
    slots: {
        base: 'flex gap-3 items-center w-fit rounded-lg bg-panel text-text text-sm px-3 py-2.5',
        input: 'grow placeholder:text-muted focus:outline-none bg-transparent py-2 px-3',
        leading: 'w-4.5 h-4.5 w-fit',
        trailing: 'w-4.5 h-4.5 w-fit'
    }
})

export const SearchInputTheme = tv({
    extend: BaseInputTheme,
    slots: {
        base: "w-full max-w-80"
    },
});