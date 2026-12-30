import { Button, Input, type InputRef } from 'antd';
import React, { useCallback, useRef, type FocusEvent } from 'react';

export const FocusTracker: React.FC = () => {
  const firstInputRef = useRef<InputRef>(null);
  const secondInputRef = useRef<InputRef>(null);
  const countRef = useRef(0);

  const onClick = useCallback(() => {
    firstInputRef?.current?.focus();
  }, []);

  const onFocus = useCallback((e: FocusEvent) => {
    if (
      e.relatedTarget === secondInputRef.current?.input ||
      e.relatedTarget === firstInputRef.current?.input
    ) {
      countRef.current += 1;
    }

    console.log(`Switch between inputs: ${countRef.current}`);
  }, []);

  return (
    <div>
      Focus Tracker
      <Input ref={firstInputRef} onFocus={onFocus} />
      <Input ref={secondInputRef} onFocus={onFocus} />
      <Button onClick={onClick}>Focus on first</Button>
    </div>
  );
};
