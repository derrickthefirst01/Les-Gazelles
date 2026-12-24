import { mount } from './mount';
import ProtectedRoute from '../components/admin/ProtectedRoute';
import AdminPhotosPage from '../pages/AdminPhotosPage';

mount(
  <ProtectedRoute>
    <AdminPhotosPage />
  </ProtectedRoute>
);
