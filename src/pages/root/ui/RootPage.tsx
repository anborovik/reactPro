import { Segmented } from 'antd';
import React, { useCallback } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';

export const RootPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleChangePage = useCallback((value: string) => navigate(`/${value}`), [navigate]);

  return (
    <div>
      <Segmented
        options={['tasks', 'login']}
        value={location.pathname}
        onChange={handleChangePage}
      />
      <Outlet />
    </div>
  );
};
