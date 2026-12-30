import { Input } from 'antd';
import React, { useCallback, useEffect, useRef, useState } from 'react';

export const PreviousInput: React.FC = () => {
  const prevInputRef = useRef('');
  const [inputData, setInputData] = useState('');

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      setInputData(e.target.value);
    },
    [setInputData],
  );

  useEffect(() => {
    prevInputRef.current = inputData;
  }, [inputData]);

  return (
    <div>
      Previous Input
      <Input onChange={onChange} />
      Previous input value: <span>{prevInputRef.current}</span>
    </div>
  );
};
