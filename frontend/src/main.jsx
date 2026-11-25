import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import "./index.css"
import "./i18n/i18n.js"
import App from "./App.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Clients from "./pages/Clients.jsx"
import Reservations from "./pages/Reservations.jsx"
import Factures from "./pages/Factures.jsx"
import Parametres from "./pages/Parametres.jsx"
import Analytics from "./pages/Analytics.jsx"
import Notifications from "./pages/Notifications.jsx"
import Landing from "./pages/Landing.jsx"
import Profil from "./pages/Profil.jsx"
import GenererSite from "./pages/GenererSite.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={localStorage.getItem("token") ? <App /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={localStorage.getItem("token") ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/clients" element={localStorage.getItem("token") ? <Clients /> : <Navigate to="/login" />} />
        <Route path="/reservations" element={localStorage.getItem("token") ? <Reservations /> : <Navigate to="/login" />} />
        <Route path="/factures" element={localStorage.getItem("token") ? <Factures /> : <Navigate to="/login" />} />
        <Route path="/parametres" element={localStorage.getItem("token") ? <Parametres /> : <Navigate to="/login" />} />
        <Route path="/analytics" element={localStorage.getItem("token") ? <Analytics /> : <Navigate to="/login" />} />
        <Route path="/notifications" element={localStorage.getItem("token") ? <Notifications /> : <Navigate to="/login" />} />
        <Route path="/profil" element={localStorage.getItem("token") ? <Profil /> : <Navigate to="/login" />} />
        <Route path="/generer-site" element={localStorage.getItem("token") ? <GenererSite /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)