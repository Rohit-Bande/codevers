import { createBrowserRouter } from "react-router-dom";
import "./App.css";
import LoginForm from "./pages/LoginForm";
import Dasboard from "./pages/Dashboard";
import { RouterProvider } from "react-router";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <LoginForm /> },
    {
      path: "dashboard",
      element: (
        <ProtectedRoute>
          <Dasboard />
        </ProtectedRoute>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
