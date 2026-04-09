import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Calendar, Compass, Home, User, Users } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "Home", labelHindi: "होम", icon: Home, exact: true },
  {
    path: "/explore",
    label: "Explore",
    labelHindi: "खोजें",
    icon: Compass,
    exact: false,
  },
  {
    path: "/assist",
    label: "Assist",
    labelHindi: "सहायता",
    icon: Users,
    exact: false,
  },
  {
    path: "/planner",
    label: "Planner",
    labelHindi: "योजना",
    icon: Calendar,
    exact: false,
  },
  {
    path: "/alerts",
    label: "Alerts",
    labelHindi: "सूचना",
    icon: Bell,
    exact: false,
  },
  {
    path: "/profile",
    label: "Profile",
    labelHindi: "प्रोफ़ाइल",
    icon: User,
    exact: false,
  },
];

export function BottomNav() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border shadow-sm pb-safe"
      style={{ background: "oklch(0.84 0.05 38)" }}
      data-ocid="bottom-nav"
      aria-label="Main navigation"
    >
      <div className="flex items-stretch max-w-screen-sm mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? currentPath === item.path
            : currentPath.startsWith(item.path) && item.path !== "/";

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 px-1 min-h-[56px] transition-smooth relative",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-current={isActive ? "page" : undefined}
              data-ocid={`nav-${item.path.replace("/", "") || "home"}`}
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition-smooth",
                  isActive && "scale-110",
                )}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span className="text-[10px] font-body font-medium leading-tight">
                {item.label}
              </span>
              <span className="text-[9px] font-body leading-tight opacity-70">
                {item.labelHindi}
              </span>
              {isActive && (
                <span className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
