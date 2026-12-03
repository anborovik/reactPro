import React from "react";
import type { IFilterBtnProps } from "../model/types";

export const FilterButton: React.FC<IFilterBtnProps> = ({name, disabled = false, onClick}) => {
    return <button disabled={disabled} onClick={onClick}>
        {name}
    </button>
}
