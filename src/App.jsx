import { useState } from "react";
import LoginPage from "./Login.jsx";
import Chat from "./Chat/Chat.jsx";
import "./LoadingScreen.css";

function App() {
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn || isGuestMode ? (
        <Chat />
      ) : (
        <LoginPage onLogin={() => setIsLoggedIn(true)}
          isGuestMode={() => setIsGuestMode(true)}
        />
      )}
    </>
  );
}

export default App;