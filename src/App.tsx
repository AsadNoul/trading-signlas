import { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useRoutes } from "react-router-dom";
import routes from "tempo-routes";

// Eager load the Home component
import Home from "./components/home";

// Lazy load other pages
const Signals = lazy(() => import("./components/Signals"));
const Portfolio = lazy(() => import("./components/Portfolio"));
const Markets = lazy(() => import("./components/Markets"));
const Settings = lazy(() => import("./components/Settings"));
const Login = lazy(() => import("./components/Login"));
const Signup = lazy(() => import("./components/Signup"));

function App() {
  // For Tempo routes
  if (import.meta.env.VITE_TEMPO === "true") {
    const TempoRoutes = () => useRoutes(routes);
    return <TempoRoutes />;
  }

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen w-screen">
          <div className="animate-pulse text-primary font-bold text-xl">
            Loading...
          </div>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signals" element={<Signals />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/markets" element={<Markets />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Add this before the catchall route */}
        {import.meta.env.VITE_TEMPO === "true" && <Route path="/tempobook/*" />}

        {/* Catchall route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
}

export default App;
