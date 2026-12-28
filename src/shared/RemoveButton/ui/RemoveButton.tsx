import React, { useCallback, memo } from 'react';
import type { IRemoveBtnProps } from '../model/types';
import { Button } from 'antd';

export const RemoveButton: React.FC<IRemoveBtnProps> = memo(
  ({ id, handleRemove, className, disabled }: IRemoveBtnProps) => {
    const onClick = useCallback(() => handleRemove(id), [handleRemove, id]);

    return (
      <Button
        disabled={disabled}
        className={className}
        onClick={onClick}
        icon={<span className="material-icons">delete_outline</span>}
      />
    );
  },
);
