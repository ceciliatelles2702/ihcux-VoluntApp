import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { SplashScreen } from "./components/SplashScreen";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Home } from "./components/Home";
import { ActivityDetails } from "./components/ActivityDetails";
import { Map } from "./components/Map";
import { MyRegistrations } from "./components/MyRegistrations";
import { Profile } from "./components/Profile";
import { Achievements } from "./components/Achievements";
import { SettingsPage } from "./components/SettingsPage";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <SplashScreen /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "home", element: <Home /> },
      { path: "activity/:id", element: <ActivityDetails /> },
      { path: "map", element: <Map /> },
      { path: "registrations", element: <MyRegistrations /> },
      { path: "profile", element: <Profile /> },
      { path: "achievements", element: <Achievements /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);
