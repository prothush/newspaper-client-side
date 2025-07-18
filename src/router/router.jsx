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
import ForbiddenAccess from "../pages/Forbidden/ForbiddenAccess";
import AdminRoute from "../routes/AdminRoute";
import Articles from "../pages/Articles/Articles";
import MyArticles from "../pages/MyArticles/MyArticles";
import ArticleDetails from "../pages/ArticleDetails/ArticleDetails";
import UpdateArticle from "../pages/MyArticles/UpdateArticle";
import PremiumArticles from "../pages/PremiumArticles/PremiumArticles";
import Subscription from "../pages/Subscription/Subscription";
import PaymentPage from "../pages/PaymentPage/PaymentPage";
import MyProfile from "../pages/MyProfile/MyProfile";
import PremiumRoutes from "../routes/PremiumRoutes";
import Error from "../components/Error";
import AdminDashboard from "../layouts/AdminDashBoard";
import DashboardHome from "../pages/Dashboard/DashboardHome";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "forbidden",
        Component: ForbiddenAccess
      },
      {
        path: "addArticle",
        element: <PrivateRoute> <AddArticle></AddArticle> </PrivateRoute>,
      },
      {
        path: "my-articles",
        element: <PrivateRoute><MyArticles></MyArticles></PrivateRoute>
      },
      {
        path: "articles",
        element: <Articles></Articles>
      },
      {
        path:"articles/:id",
        element: <PrivateRoute><ArticleDetails></ArticleDetails></PrivateRoute>
      },
      {
        path: "update-article/:id",
        element: <PrivateRoute><UpdateArticle></UpdateArticle></PrivateRoute>
      },
      {
        path: "premium-articles",
        element: <PrivateRoute><PremiumRoutes><PremiumArticles></PremiumArticles></PremiumRoutes></PrivateRoute>
      },
      {
        path: "subscription",
        element: <PrivateRoute><Subscription></Subscription></PrivateRoute>
      },
      {
        path: "payment",
        element: <PrivateRoute><PaymentPage></PaymentPage></PrivateRoute>
      },
      {
        path:"profile",
        element: <PrivateRoute><MyProfile></MyProfile></PrivateRoute>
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
    element: <PrivateRoute><AdminRoute><DashboardLayout></DashboardLayout> </AdminRoute></PrivateRoute>,
    children: [
      {
        index: true,
        Component: DashboardHome
      },
      {
        path: "add-publisher",
        element: <AddPublishers></AddPublishers>
      },
      {
        path: "all-articles",
        element: <AllArticles></AllArticles>
      },
      {
        path: "all-users",
        element: <AllUsers></AllUsers>
      },
    ]
  }
]);