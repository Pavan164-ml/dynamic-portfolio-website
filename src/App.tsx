import { lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { LoadingProvider } from "./context/LoadingProvider";
import "./App.css";

const MainContainer = lazy(() => import("./components/MainContainer"));
const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === "true";

const App = () => {
  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer />
        </Suspense>
      </LoadingProvider>
      {!isGitHubPages && <Analytics />}
    </>
  );
};

export default App;
