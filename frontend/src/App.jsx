import Home from "./Pages/Home";
import { ContextProvider } from "./context/AuthContext";
import { Route, Routes } from "react-router-dom";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import Create from "./Pages/Create";
import Edit from "./Pages/Edit";

const App = () => {
  return (
    <ContextProvider>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <Create />
            </ProtectedRoute>
          }
        />

        <Route
          path={`/edit/:id`}
          element={
            <ProtectedRoute>
              <Edit />
            </ProtectedRoute>
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Register Page */}
        <Route path="/register" element={<Register />} />
      </Routes>
      <Toaster position="top-center" />
    </ContextProvider>
  );
};

export default App;