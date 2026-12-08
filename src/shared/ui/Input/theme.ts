import { tv } from "tailwind-variants";

export const BaseInputTheme = tv({
    slots: {
        base: 'flex flex-col gap-2 text-muted',
        label: 'text-sm',
        containerInput: 'flex border border-transparent gap-3 items-center w-full rounded-lg bg-panel text-text px-3 py-1.5',
        input: 'flex-1 placeholder:text-muted focus:outline-none bg-transparent',
        invalid: 'text-red text-xs',
        leading: 'size-4.5 shrink-0',
        trailing: 'size-4.5 shrink-0'
    },
    variants: {
        error: {
            true: {
                containerInput: 'border-red'
            }
        }
    }
})

export const SearchInputTheme = tv({
    extend: BaseInputTheme,
    slots: {
        base: "w-full max-w-80"
    },
});