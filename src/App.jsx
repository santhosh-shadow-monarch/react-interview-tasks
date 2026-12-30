import { Route, Routes, useLocation } from "react-router-dom";
import "./App.scss";
import HomePage from "./pages/homePage/HomePage";
import Counter from "./pages/counter/Counter";
import BackButton from "./components/backButton/BackButton";

function App() {
  const location = useLocation();
  return (
    <>
      {location.pathname !== "/" ? <BackButton /> : <></>}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/counter" element={<Counter />} />
      </Routes>
    </>
  );
}

export default App;
