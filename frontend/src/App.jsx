import { Outlet } from "react-router";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ContextProvider from "./components/Authcontext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ContextProvider>
        <Header />
        <div className="d-flex flex-column min-vh-100">
          <main className="flex-grow-1">
            <Outlet />
          </main>
          <Footer />
        </div>
        <ToastContainer position="top-right" autoClose={2000} />

      </ContextProvider>
    </>
  );
}

export default App;
