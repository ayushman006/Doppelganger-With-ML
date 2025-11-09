import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Scheduler from "./components/Scheduler";
import StudyWithMe from "./components/StudyWithMe";
import Doppelganger from "./components/Doppelganger";
import MLRecommendations from "./components/MLRecommendations";
import MLTraining from "./components/MLTraining";
import PrevActivity from "./components/PrevActivity";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";

// Main App Content (wrapped in AuthProvider)
function AppContent() {
  const [page, setPage] = useState("Doppelganger");
  const { isAuthenticated, loading, user } = useAuth();

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <Login />;
  }

  const renderPage = () => {
    switch (page) {
      case "Scheduler":
        return <Scheduler />;
      case "Study With Me":
        return <StudyWithMe />;
      case "Doppelganger":
        return <Doppelganger />;
      case "ML Recommendations":
        return <MLRecommendations />;
      case "ML Training":
        return <MLTraining />;
      case "Previous Activity":
        return <PrevActivity />;
      case "About":
        return <About />;
      case "Contact Us":
        return <Contact />;
      default:
        return <Doppelganger />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar onSelect={setPage} user={user} />
      <main className="flex-1 p-8 overflow-y-auto">{renderPage()}</main>
    </div>
  );
}

// Main App Component with AuthProvider
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
