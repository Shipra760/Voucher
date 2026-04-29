import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateVoucher from "./pages/CreateVoucher";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { VoucherProvider } from "./context/VoucherContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <AuthProvider>
      <VoucherProvider>
        <BrowserRouter>
          <ToastContainer />
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/create" element={<PrivateRoute><CreateVoucher /></PrivateRoute>} />
            <Route path="/edit/:id" element={<PrivateRoute><CreateVoucher /></PrivateRoute>} />
          </Routes>
        </BrowserRouter>
      </VoucherProvider>
    </AuthProvider>
  );
}