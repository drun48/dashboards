import { tv } from "tailwind-variants";

export const DropdownTheme = tv({
    slots: {
        base: 'flex flex-col gap-0.5 p-2 rounded-xl bg-raised border border-line',
        item: 'flex w-full gap-3 px-3 py-2 cursor-pointer hover:bg-blueHover rounded-lg',
        icon: '',
        label: 'text-text text-sm'
    }
})

export const ActionDropdownTheme = tv({
    slots: {
        base: 'relative w-fit h-fit cursor-pointer',
        dropdown: 'absolute'
    },
    variants: {
        positionHorizontal: {
            left: {
                dropdown: 'left-0'
            },
            center: {
                dropdown: 'left-1/2 -translate-x-1/2'
            },
            right: {
                dropdown: 'right-0'
            }
        },
        positionVertical: {
            up: {
                dropdown: 'bottom-full mb-2'
            },
            down: {
                dropdown: 'top-full mt-2'
            }
        }
    },
    defaultVariants: {
        positionHorizontal: 'right',
        positionVertical: 'down'
    }
})