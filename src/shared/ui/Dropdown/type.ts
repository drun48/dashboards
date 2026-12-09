import { TPropsWithUi } from "@/shared/types/TPropsWithUi"
import { ActionDropdownTheme, DropdownTheme } from "./theme"
import { FC, MouseEventHandler, PropsWithChildren } from "react"
import { ThemeUI } from "@/shared/types/ThemeUi"
import { VariantProps } from "tailwind-variants"

export type Item = {
    label?: string,
    icon?: React.ReactNode
    ui?: Pick<ThemeUI<typeof DropdownTheme>, 'item' | 'label' | 'icon'>
    onSelect?: MouseEventHandler<HTMLDivElement>

}

export type DropDownList = Item[]

export type Props = TPropsWithUi<{
    list?: Item[]
}, typeof DropdownTheme>

export type PropsActions = {
    action: React.ReactNode,
    dropdown: React.ReactNode,
    variant?: VariantProps<typeof ActionDropdownTheme>
}