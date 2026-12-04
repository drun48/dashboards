import { tv } from "tailwind-variants";

export const SidebarTheme = tv({
    slots: {
        base: 'flex flex-col w-60 px-5 py-4 justify-between bg-side min-h-screen transition-width duration-300',
        collapseIcon: 'w-6 h-6 fill-current text-text cursor-pointer transition-colors self-end hover:fill-blueHover',
        wrapperLogoNavigation: 'flex flex-col gap-2',
        logoContainer: 'flex items-center gap-2 h-14 [&>svg]:shrink-0 transition-[gap] duration-300',
        title: 'text-lg font-semibold leading-[145%] text-text max-w-[200px] opacity-100 transition-[max-width,opacity] duration-300 overflow-hidden whitespace-nowrap',
        wrapperNavigation: 'flex flex-col gap-2 w-full',
        titleNavigation: 'text-[10px] font-semibold leading-[145%] text-sub max-w-[200px] opacity-100 transition-[max-width,opacity] duration-300 overflow-hidden whitespace-nowrap',
    },
    variants: {
        collapsed: {
            true: {
                base: 'w-20',
                logoContainer: 'gap-0',
                title: 'opacity-0 max-w-0',
                titleNavigation: 'opacity-0 max-w-0',
                collapseIcon: "transition-transform duration-300 rotate-180",
            }
        }
    }
});

export const LayoutLinkTheme = tv({
    slots: {
        base: 'flex items-center w-full min-w-0 gap-2 px-3 py-2 [&>svg]:shrink-0 transition-[color,background-color,gap,padding] duration-300 rounded-lg data-[active=true]:bg-tint data-[active=true]:text-text hover:bg-blueHover hover:text-text',
        title: 'text-sm font-semibold leading-[145%] text-inherit max-w-[200px] opacity-100 transition-[max-width,opacity] duration-300 overflow-hidden whitespace-nowrap',
    },
    variants: {
        collapsed: {
            true: {
                base: 'gap-0 px-2',
                title: 'opacity-0 max-w-0'
            }
        }
    }
});
