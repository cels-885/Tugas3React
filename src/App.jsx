import React from "react";
import "./App.css";
import Home from "./components/Pages";
import Books from "./components/Pages/books";
import Teams from "./components/Pages/Team";
import Contacts from "./components/Pages/contact";
import Login from "./components/Pages/auth/login";
import Register from "./components/Pages/auth/register";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    // Component: RootLayout, // pakai layout biar Header dan Outlet tampil di semua halaman
    children: [
      { index: true, Component: Home },
      { path: "books", Component: Books },
      { path: "team", Component: Teams },
      { path: "contact", Component: Contacts },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },
]);

function App() {
  return (
    <div className="container">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
