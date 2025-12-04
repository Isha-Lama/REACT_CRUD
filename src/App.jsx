import { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import UserPage from "./components/UserPage";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    setLoggedIn(!!token);
  }, []);

  return (
    <>
      {!loggedIn ? (
        <LoginForm onLoginSuccess={() => setLoggedIn(true)} />
      ) : (
        <UserPage onLogout={() => setLoggedIn(false)} />
      )}

      
    </>
  );
}

export default App;
