import { BrowserRouter, Route, Routes } from "react-router-dom";
import Invite from "./pages/Invite";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Invite />} /> {/* 기본 페이지 */}
        <Route path="/invite" element={<Invite />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
