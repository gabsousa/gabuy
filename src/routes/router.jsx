import { createBrowserRouter } from "react-router-dom";
import BaseLayout from "../layouts/BaseLayout";
import { LibooPage, LibooPrivacyPage, LibooSupportPage, LibooTermsPage } from "../apps/liboo";
import AppsPage from "../pages/AppsPage";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <BaseLayout />,
      errorElement: <NotFoundPage />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "apps",
          element: <AppsPage />,
        },
        {
          path: "apps/liboo",
          element: <LibooPage />,
        },
        {
          path: "apps/liboo/privacy",
          element: <LibooPrivacyPage />,
        },
        {
          path: "apps/liboo/terms",
          element: <LibooTermsPage />,
        },
        {
          path: "apps/liboo/support",
          element: <LibooSupportPage />,
        },
        {
          path: "*",
          element: <NotFoundPage />,
        },
      ],
    },
  ],
  { basename },
);
