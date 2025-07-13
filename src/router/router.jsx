import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AddArticle from "../pages/AddArticle/AddArticle";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import DashboardLayout from "../layouts/DashboardLayout";
import AddPublishers from "../pages/Dashboard/AddPublishers";
import AllArticles from "../pages/Dashboard/AllArticles";
import AllUsers from "../pages/Dashboard/AllUsers";
import PrivateRoute from "../routes/PrivateRoute";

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
        element: <PrivateRoute> <AddArticle></AddArticle> </PrivateRoute>,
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
  },
  {
    path: "dashboard",
    element: <PrivateRoute> <DashboardLayout></DashboardLayout> </PrivateRoute>,
    children: [
      {
        path: "add-publisher",
        Component: AddPublishers
      },
      {
        path: "all-articles",
        Component: AllArticles
      },
      {
        path: "all-users",
        Component: AllUsers
      }
    ]
  }
]);