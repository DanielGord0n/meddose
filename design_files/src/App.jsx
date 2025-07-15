import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ScreenAge } from "./screens/ScreenAge";
import { ScreenConnectTo } from "./screens/ScreenConnectTo";
import { ScreenDaily } from "./screens/ScreenDaily";
import { ScreenHeight } from "./screens/ScreenHeight";
import { ScreenHistory } from "./screens/ScreenHistory";
import { ScreenIntroInput } from "./screens/ScreenIntroInput";
import { ScreenLogoSplash } from "./screens/ScreenLogoSplash";
import { ScreenName } from "./screens/ScreenName";
import { ScreenSex } from "./screens/ScreenSex";
import { ScreenWeightUnit } from "./screens/ScreenWeightUnit";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <ScreenLogoSplash />,
  },
  {
    path: "/screen-0-u8211-logo-splash-screen",
    element: <ScreenLogoSplash />,
  },
  {
    path: "/screen-2-u8211-sex-selection",
    element: <ScreenSex />,
  },
  {
    path: "/screen-2-u8211-name",
    element: <ScreenName />,
  },
  {
    path: "/screen-0-u8211-connect-to-patch",
    element: <ScreenConnectTo />,
  },
  {
    path: "/screen-0-u8211-daily-dosage-tab",
    element: <ScreenDaily />,
  },
  {
    path: "/screen-3-u8211-age",
    element: <ScreenAge />,
  },
  {
    path: "/screen-4-u8211-weight-u43-unit-selector",
    element: <ScreenWeightUnit />,
  },
  {
    path: "/screen-5-u8211-height",
    element: <ScreenHeight />,
  },
  {
    path: "/screen-0-u8211-history",
    element: <ScreenHistory />,
  },
  {
    path: "/screen-1-u8211-intro-input-form-page",
    element: <ScreenIntroInput />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
