import { Route, Routes } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { AppLayout } from '../layouts/AppLayout';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { GroupDetails } from '../pages/GroupDetails/GroupDetails';
import { Login } from '../pages/Login/Login';
import { Register } from '../pages/Register/Register';
import { NotFound } from '../pages/NotFound/NotFound';
import { ProtectedRoute } from './ProtectedRoute';

export function AppRoutes() {
  return <Routes>
    <Route element={<AuthLayout />}>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
    </Route>
    <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="groups/:groupId" element={<GroupDetails />} />
      </Route>
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
