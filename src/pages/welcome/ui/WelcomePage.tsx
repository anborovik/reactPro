import React from 'react';
import cls from './WelcomePage.module.css';

export const WelcomePage: React.FC = () => {
  return (
    <div className={cls.wrapper}>
      <div>Welcome to ReactPro project!</div>
      <div>Select page on the top button</div>
    </div>
  );
};
