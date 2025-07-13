import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AddArticle from "../pages/AddArticle/AddArticle";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "addArticle",
        Component: AddArticle
      }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login
      },

      {
        path: "register",
        Component: Register
      }

    ]
  }
]);