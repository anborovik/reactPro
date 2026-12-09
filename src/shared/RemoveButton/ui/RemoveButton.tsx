import React, { useCallback, memo } from 'react'
import type { IRemoveBtnProps } from '../model/types'

export const RemoveButton: React.FC<IRemoveBtnProps> = memo(({id, handleRemove}: IRemoveBtnProps) => {
    const onClick = useCallback(
        (_: React.MouseEvent<HTMLButtonElement, MouseEvent>) => handleRemove(id),
        [handleRemove, id]
    )

    return  <button onClick={onClick}>
        <span className="material-icons">
            delete_outline
        </span>
    </button>
});