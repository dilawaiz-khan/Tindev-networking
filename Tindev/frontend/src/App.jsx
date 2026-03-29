import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import ExplorePage from "./pages/ExplorePage";
import AuthPages from "./pages/AuthPages";
import { AnimatedBg } from "./pages/AuthPages";
export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (pageName) => {
    setPage(pageName);
    window.scrollTo(0, 0);
  };

  return (
    <>
    <AnimatedBg/>
      {page === "home"    && <LandingPage navigate={navigate} />}
      {page === "explore" && <ExplorePage navigate={navigate} />}
      {page === "signup"  && <AuthPages defaultPage="signup"  navigate={navigate}/>}
      {page === "login"   && <AuthPages defaultPage="login"   navigate={navigate}/>}
    </>
  );
}