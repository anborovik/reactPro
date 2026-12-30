import { Button } from 'antd';
import React, { useCallback, useRef } from 'react';
import { type ClickData } from '../model/types';

export const ClickTimer: React.FC = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: new Date().getTime(),
    clickCounter: 0,
  });

  const onClick = useCallback(() => {
    const currentTime = new Date().getTime();
    const currentCount = clickDataRef.current.clickCounter + 1;
    console.log(`Total clicks: ${currentCount}`);
    console.log(
      `Seconds from previous click: ${(currentTime - clickDataRef.current.startTime) / 1000}`,
    );
    clickDataRef.current = {
      startTime: currentTime,
      clickCounter: currentCount,
    };
  }, []);

  return (
    <div>
      <div>Click Timer</div>
      <Button onClick={onClick}>Click Me!</Button>
    </div>
  );
};
