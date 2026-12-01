import { lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { LoadingProvider } from "./context/LoadingProvider";
import "./App.css";

const MainContainer = lazy(() => import("./components/MainContainer"));

const App = () => {
  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer />
        </Suspense>
      </LoadingProvider>
      <Analytics />
    </>
  );
};

export default App;
