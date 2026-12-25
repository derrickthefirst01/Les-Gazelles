import { mount } from './mount';
import ProtectedRoute from '../components/admin/ProtectedRoute';
import AdminDevelopersPage from '../pages/AdminDevelopersPage';
mount(<ProtectedRoute><AdminDevelopersPage /></ProtectedRoute>);