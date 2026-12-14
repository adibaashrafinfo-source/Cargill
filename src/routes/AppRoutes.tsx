import { createBrowserRouter, RouteObject } from 'react-router-dom';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { RawMaterialsPage } from './pages/inventory/raw-materials/RawMaterialsPage';
import { AppLayout } from './components/layout/AppLayout';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />, // Assuming a layout component exists
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'inventory/raw-materials',
        element: <RawMaterialsPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
