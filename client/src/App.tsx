import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { RequireAuth, RequireRole } from './components/layout/Guards';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Quests from './pages/Quests';
import Armory from './pages/Armory';
import Orders from './pages/Orders';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import MyQuests from './pages/MyQuests';
import RegisterQuest from './pages/RegisterQuest';
import Loadouts from './pages/Loadouts';
import LoadoutBuilder from './pages/LoadoutBuilder';
import Journal from './pages/Journal';
import CommanderOrder from './pages/CommanderOrder';
import AdminUsers from './pages/AdminUsers';
import AdminEquipment from './pages/AdminEquipment';
import AdminReports from './pages/AdminReports';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } });

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/quests" element={<Quests />} />
            <Route path="/armory" element={<Armory />} />
            <Route path="/orders" element={<Orders />} />

            {/* Auth required */}
            <Route element={<RequireAuth />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/my-quests" element={<MyQuests />} />
              <Route path="/register-quest/:id" element={<RegisterQuest />} />
              <Route path="/loadouts" element={<Loadouts />} />
              <Route path="/loadouts/:id" element={<LoadoutBuilder />} />
              <Route path="/journal" element={<Journal />} />
            </Route>

            {/* Commander */}
            <Route element={<RequireRole roles={['commander', 'admin']} />}>
              <Route path="/commander/order" element={<CommanderOrder />} />
            </Route>

            {/* Admin */}
            <Route element={<RequireRole roles={['admin']} />}>
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/equipment" element={<AdminEquipment />} />
              <Route path="/admin/reports" element={<AdminReports />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
