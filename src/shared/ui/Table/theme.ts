import { tv } from "tailwind-variants";

export const TableTheme = tv({
    slots: {
        base: 'w-full border border-line rounded-xl bg-side',
        header: 'grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))]',
        headerCell: 'text-sm leading-[145%] p-4',
        row: 'grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] bg-panel border-t border-line',
        cell: 'text-sm font-normal leading-[145%] text-text p-4',
        footer: 'bg-panel',
    },
});