import { BrowserRouter, Route, Routes } from "react-router-dom";
import EventList from "./pages/EventList";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/events" element={<EventList />} />
      </Routes>
    </BrowserRouter>
  );
}