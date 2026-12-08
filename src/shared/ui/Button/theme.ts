import { tv } from "tailwind-variants";

export const BaseButtonTheme = tv({
    slots: {
        base: 'group/button flex items-center w-fit rounded-lg py-0.5 text-sm cursor-pointer',
        content: 'flex justify-center gap-3 flex-1 rounded-xl min-w-25 py-2 group-active/button:inset-shadow-[0_0_0_20px_rgb(255_255_255/0.1)]',
        label: 'focus:outline-none cursor-inherit',
        leading: 'size-4.5 shrink-0',
        trailing: 'size-4.5 shrink-0'
    },
    variants: {
        variant: {
            primary: {
                base: 'bg-blue hover:bg-blueHover',
                label: 'text-text'
            },
            secondary: {
                base: 'bg-panel border border-line',
                label: 'text-text'
            },
            error: {
                base: 'bg-redBg',
                label: 'text-red'
            },
            success: {
                base: 'bg-greenBg',
                label: 'text-green'
            },
        },
        disable: {
            true: {
                base: 'bg-raised cursor-not-allowed hover:bg-raised',
                content: 'active:inset-shadow-none',
                label: 'text-sub'
            }
        }
    },
    defaultVariants: {
        variant: 'primary',
        disable: false
    }
})