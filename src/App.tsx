import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import NotFound from "./Pages/NotFound";
import MainLayout from "./MainLayout";
import routes from "./routes/routes";
import SingleProduct from "./Pages/SingleProduct";
import Saved from "./Pages/Saved";
import Bag from "./Pages/Bag";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            {routes.map((item) => (
              <Route key={item.name} path={item.url} element={item.component} />
            ))}

            <Route path={"collection/:id"} element={<SingleProduct />} />
            <Route path={"/saved"} element={<Saved />} />
            <Route path={"/bag"} element={<Bag />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <Toaster
          position="top-center"
          reverseOrder={false}
          gutter={8}
          containerClassName=""
          containerStyle={{}}
          toasterId="default"
          toastOptions={{
            className: "text-main bg-surface",
            duration: 3000,
            removeDelay: 1000,

            // Default options for specific types
            success: {
              duration: 3000,
              iconTheme: {
                primary: "lightgreen",
                secondary: "black",
              },
            },
            error: {
              duration: 3000,
              iconTheme: {
                primary: "red",
                secondary: "black",
              },
            },
          }}
        />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
