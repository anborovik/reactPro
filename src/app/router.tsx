import { LoginPage } from 'pages/login';
import { RefsPage } from 'pages/refs';
import { RootPage } from 'pages/root';
import { TaskPage } from 'pages/tasks';
import { WelcomePage } from 'pages/welcome';
import { createHashRouter, createRoutesFromElements, Route } from 'react-router-dom';

export const router = createHashRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootPage />}>
      <Route index element={<WelcomePage />} />
      <Route path="tasks">
        <Route index element={<TaskPage />} />
      </Route>
      <Route path="login">
        <Route index element={<LoginPage />} />
      </Route>
      <Route path="refs">
        <Route index element={<RefsPage />} />
      </Route>
    </Route>,
  ),
);
