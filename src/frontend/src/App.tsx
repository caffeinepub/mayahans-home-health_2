import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import AdminPage from "./pages/AdminPage";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";
import BookPage from "./pages/BookPage";
import EventPlanningPage from "./pages/EventPlanningPage";
import FranchisePage from "./pages/FranchisePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import RegisterProfessionalPage from "./pages/RegisterProfessionalPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ServicesPage from "./pages/ServicesPage";
import WriteBlogPage from "./pages/WriteBlogPage";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="top-right" richColors />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});
const serviceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/$id",
  component: ServiceDetailPage,
});
const eventPlanningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/event-planning",
  component: EventPlanningPage,
});
const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book",
  component: BookPage,
});
const myBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-bookings",
  component: MyBookingsPage,
});
const registerProfessionalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register-professional",
  component: RegisterProfessionalPage,
});
const franchiseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/franchise",
  component: FranchisePage,
});
const blogListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogListPage,
});
const writeBlogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/write",
  component: WriteBlogPage,
});
const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$id",
  component: BlogPostPage,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRoute,
  serviceDetailRoute,
  eventPlanningRoute,
  bookRoute,
  myBookingsRoute,
  registerProfessionalRoute,
  franchiseRoute,
  blogListRoute,
  writeBlogRoute,
  blogPostRoute,
  adminRoute,
  loginRoute,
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
