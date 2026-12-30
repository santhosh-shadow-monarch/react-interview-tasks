import { Route, Routes, useLocation } from "react-router-dom";
import "./App.scss";
import HomePage from "./pages/homePage/HomePage";
import Counter from "./pages/counter/Counter";
import BackButton from "./components/backButton/BackButton";
import RegisterationForm from "./pages/registerationForm/RegisterationForm";

function App() {
  const location = useLocation();
  return (
    <>
      {location.pathname !== "/" ? <BackButton /> : <></>}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/registeration-form" element={<RegisterationForm />} />
      </Routes>
    </>
  );
}

export default App;
