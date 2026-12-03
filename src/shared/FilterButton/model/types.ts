import React from "react"

export interface IFilterBtnProps {
    name: string
    disabled?: boolean
    onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
}