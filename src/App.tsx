import "./App.scss";
import { RouterProvider } from "react-router-dom";
import Routes from "./routes";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster />
      <RouterProvider router={Routes}></RouterProvider>
    </>
  );
}

export default App;
