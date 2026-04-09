import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root";
import { Route as adminRoute } from "./routes/admin";
import { Route as alertsRoute } from "./routes/alerts";
import { Route as assistRoute } from "./routes/assist";
import { Route as bookRoute } from "./routes/book.$helperId";
import { Route as chatRoute } from "./routes/chat.$threadId";
import { Route as contributorRoute } from "./routes/contributor";
import { Route as exploreRoute } from "./routes/explore";
import { Route as fareRoute } from "./routes/fare";
import { Route as indexRoute } from "./routes/index";
import { Route as placeRoute } from "./routes/place.$id";
import { Route as plannerRoute } from "./routes/planner";
import { Route as profileRoute } from "./routes/profile";
import { Route as templeRoute } from "./routes/temple.$id";
import { Route as tipsRoute } from "./routes/tips";
import { Route as volunteerRoute } from "./routes/volunteer";

const routeTree = rootRoute.addChildren([
  indexRoute,
  exploreRoute,
  assistRoute,
  plannerRoute,
  alertsRoute,
  profileRoute,
  placeRoute,
  templeRoute,
  fareRoute,
  tipsRoute,
  chatRoute,
  bookRoute,
  volunteerRoute,
  contributorRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
