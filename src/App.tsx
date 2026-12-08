import { lazy, Suspense, useEffect, useState } from "react";
import { AppShell } from "./layouts/AppShell";
import { LandingPage } from "./pages/LandingPage";
import { getCurrentRoute } from "./utils/navigation";

const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((module) => ({ default: module.DashboardPage })),
);
const ModulePage = lazy(() =>
  import("./pages/ModulePage").then((module) => ({ default: module.ModulePage })),
);

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(getCurrentRoute);

  useEffect(() => {
    const handleRouteChange = () => setCurrentRoute(getCurrentRoute());
    window.addEventListener("hashchange", handleRouteChange);
    return () => window.removeEventListener("hashchange", handleRouteChange);
  }, []);

  if (currentRoute === "home") return <LandingPage />;

  return (
    <AppShell currentRoute={currentRoute}>
      <Suspense fallback={<div className="page-loading" role="status">Loading workspace…</div>}>
        {currentRoute === "dashboard"
          ? <DashboardPage />
          : <ModulePage route={currentRoute} />}
      </Suspense>
    </AppShell>
  );
}
