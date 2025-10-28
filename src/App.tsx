import { useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import { Dashboard } from './views/dashboard/Dashboard.tsx';
import { Play } from './views/play/Play.tsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="play/*" element={<Play />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;
