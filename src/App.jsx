import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import AuthLayout from "./Pages/Layout/AuthLayout/AuthLayout";
import Login from "./Pages/Auth/Login/Login";
import NotFound from "./Pages/NotFound/NotFound";
import MainLayout from "./Pages/Layout/MainLayout/MainLayout";
import PostDetails from "./Pages/PostDetails/PostDetails";
import NewsFeed from "./Pages/NewsFeed/NewsFeed";
import Profile from "./Pages/Profile/Profile";
import Signup from "./Pages/Auth/Signup/Signup";
import AppProtectedRoutes from "./components/ProtectedRoutes/AppProtectedRoutes";
import AuthProtectedRoutes from "./components/ProtectedRoutes/AuthProtectedRoutes";
import UserLayout from "./Pages/Layout/UserLayout/UserLayout";
import Notifications from "./Pages/Notifications/Notifications";
import Settings from "./Pages/Settings/Settings";
import Saved from "./Pages/Saved/SavedPosts";
import MyPosts from "./Pages/MyPosts/MyPosts";
import Community from "./Pages/Community/Community";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <AuthProtectedRoutes>
          <AuthLayout />
        </AuthProtectedRoutes>
      ),
      children: [
        {
          path: "login",
          element: <Login />,
        },
        { path: "/signin", element: <Navigate to={"/login"} /> },
        {
          path: "signup",
          element: <Signup />,
        },
        { path: "/register", element: <Navigate to={"/signup"} /> },
        { path: "*", element: <NotFound /> },
      ],
    },
    {
      path: "/",
      element: (
        <AppProtectedRoutes>
          <MainLayout />
        </AppProtectedRoutes>
      ),
      children: [
        {
          index: true,
          element: <NewsFeed />,
        },
        {
          path: "post/:id",
          element: <PostDetails />,
        },
        {
          path: "saved",
          element: <Saved />,
        },
        {
          path: "MyPosts",
          element: <MyPosts />,
        },
        {
          path: "community",
          element: <Community />,
        },
        { path: "*", element: <NotFound /> },
      ],
    },
    {
      path: "/",
      element: (
        <AppProtectedRoutes>
          <UserLayout />
        </AppProtectedRoutes>
      ),
      children: [
        {
          path: "/profile",
          element: <Profile />,
        },
        {
          path: "/notifications",
          element: <Notifications />,
        },
        {
          path: "/settings",
          element: <Settings />,
        },
        ,
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
