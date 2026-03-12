import { createBrowserRouter } from 'react-router';
import Landing from './pages/public/Landing';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import DashboardCliente from './pages/cliente/Dashboard';
import DashboardBarbero from './pages/barbero/Dashboard';
import DashboardAdministradora from './pages/administradora/Dashboard';
import DashboardGerente from './pages/gerente/Dashboard';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/dashboard/cliente',
    Component: DashboardCliente,
  },
  {
    path: '/dashboard/barbero',
    Component: DashboardBarbero,
  },
  {
    path: '/dashboard/administradora',
    Component: DashboardAdministradora,
  },
  {
    path: '/dashboard/gerente',
    Component: DashboardGerente,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);
