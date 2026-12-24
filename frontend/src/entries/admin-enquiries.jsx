import { mount } from './mount';
import ProtectedRoute from '../components/admin/ProtectedRoute';
import AdminEnquiriesPage from '../pages/AdminEnquiriesPage';

mount(
  <ProtectedRoute>
    <AdminEnquiriesPage />
  </ProtectedRoute>
);
