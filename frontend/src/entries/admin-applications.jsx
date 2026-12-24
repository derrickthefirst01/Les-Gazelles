import { mount } from './mount';
import ProtectedRoute from '../components/admin/ProtectedRoute';
import AdminApplicationsPage from '../pages/AdminApplicationsPage';

mount(
  <ProtectedRoute>
    <AdminApplicationsPage />
  </ProtectedRoute>
);
