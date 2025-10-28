import { Link, Route, Routes } from 'react-router-dom';
import { Stages } from '@/views/play/stages/Stages.tsx';
import { Cars } from '@/views/play/cars/Cars.tsx';
import { Game } from '@/views/play/game/Game.tsx';

export function Play() {
  return (
    <Routes>
      <Route
        index
        element={
          <>
            <Link to={'stages'}>Stages</Link>
          </>
        }
      />
      <Route path="stages" element={<Stages />} />
      <Route path="cars" element={<Cars />} />
      <Route path="game" element={<Game />} />
    </Routes>
  );
}
