import "./App.css";
import { HeroUIProvider } from "@heroui/react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ToastProvider } from "@heroui/react";
import Mainlayout from "./Layouts/Mainlayout";
import Authlayout from "./Layouts/Authlayout";
import Protectedroute from "./protectedroute/Protectedroute";
import Feed from "./pages/Feed";
import Signin from "./pages/Signin";
import Protectedrouteauth from "./protectedroute/Protectauth";
import Profile from "./pages/Profile";
import NotFound from "./pages/Notfound";
import Signup from "./pages/signup";
import AuthProvider from "./context/authcontext";
import Postdetails from "./pages/Postdetails";
import Settings from "./pages/Settings";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { index: true, element:<Protectedroute><Feed /></Protectedroute> },
      { path: "profile", element: <Protectedroute><Profile /></Protectedroute> },
      { path: "post/:id", element: <Protectedroute><Postdetails /></Protectedroute> },
      {path:"settings",element:<Protectedroute><Settings /></Protectedroute>}
    ],
  },

  {
    path: "/auth",
    element: <Authlayout />,
    children: [
      { path: "signin", element: <Protectedrouteauth><Signin /></Protectedrouteauth> },
      { path: "signup", element: <Protectedrouteauth><Signup /></Protectedrouteauth> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return (
    <AuthProvider>
    <HeroUIProvider>
      <ToastProvider />
      <RouterProvider router={router} />
    </HeroUIProvider>
    </AuthProvider>

  );
}

export default App;
