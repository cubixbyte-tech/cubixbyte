import { useState } from "react";
import { LimitedDropAuth } from "./components/LimitedDropAuth";
import { CubixByteWebsite } from "./components/CubixByteWebsite";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) return <CubixByteWebsite onLogout={() => setIsLoggedIn(false)} />;
  return <LimitedDropAuth onLogin={() => setIsLoggedIn(true)} />;
}
