
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import { Landing } from './pages/Landing';
import CustomCursor from './components/CustomCursor';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Subscriptions } from './pages/Subscriptions';
import { AddSubscription } from './pages/AddSubscription';
import { CategoryAnalytics } from './pages/CategoryAnalytics';
import { ToolAnalytics } from './pages/ToolAnalytics';
import { NotFound } from './pages/NotFound';

// Layouts and Auth
import { DashboardLayout } from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes inside Dashboard Layout */}
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/analytics/category" element={<CategoryAnalytics />} />
          <Route path="/analytics/tools" element={<ToolAnalytics />} />
          <Route path="/add-subscription" element={<AddSubscription />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 404 Catch All */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
