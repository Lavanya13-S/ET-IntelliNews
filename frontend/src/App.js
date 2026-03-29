import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import NewsNavigator from "./pages/NewsNavigator";
import Vernacular from "./pages/Vernacular";
import StoryArc from "./pages/StoryArc";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/navigator" element={<NewsNavigator />} />
          <Route path="/vernacular" element={<Vernacular />} />
          <Route path="/story-arc" element={<StoryArc />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
