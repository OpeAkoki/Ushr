import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage.jsx";
import { SuperAdminPage } from "./pages/SuperAdminPage.jsx";
import { AdminEventsPage } from "./pages/AdminEventsPage.jsx";
import { AdminEventPage } from "./pages/AdminEventPage.jsx";
import { GuestFlashcardPage } from "./pages/GuestFlashcardPage.jsx";
import { EventsProvider } from "./context/EventsContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <EventsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/superadmin"
              element={
                <ProtectedRoute>
                  <SuperAdminPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminEventsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events/:eventId"
              element={
                <ProtectedRoute>
                  <AdminEventPage />
                </ProtectedRoute>
              }
            />
            <Route path="/g/:token" element={<GuestFlashcardPage />} />
          </Routes>
        </BrowserRouter>
      </EventsProvider>
    </AuthProvider>
  );
}
