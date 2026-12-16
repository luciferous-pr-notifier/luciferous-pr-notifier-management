import { createBrowserRouter } from "react-router";

import { LDefault } from "@/layouts/l-default";
import { VAbout } from "@/views/v-about";
import { VHome } from "@/views/v-home";

export const router = createBrowserRouter([
  {
    Component: LDefault,
    children: [
      { index: true, Component: VHome },
      { path: "/about", Component: VAbout },
    ],
  },
]);
