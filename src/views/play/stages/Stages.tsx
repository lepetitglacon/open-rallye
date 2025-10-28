import { useStageStore } from '@/store/useStageStore.ts';
import { Link } from 'react-router-dom';

export function Stages() {
  const countries = [
    {
      id: 'france',
      name: 'France',
      maps: [
        {
          id: 'username/france/besancon/bregille',
          name: 'Bregille',
          country: 'France',
          city: 'Besançon',
        },
      ],
    },
    {
      id: 'uk',
      name: 'UK',
      maps: [
        {
          id: 'username/uk/london/the-city',
          name: 'The City',
          country: 'UK',
          city: 'London',
        },
      ],
    },
  ];

  const stage = useStageStore((s) => s.stage);
  const setStage = useStageStore((s) => s.setStage);

  return (
    <>
      <pre>{JSON.stringify(stage)}</pre>
      {countries.map((c) => {
        return <div onClick={() => setStage(c)}>{c.id}</div>;
      })}

      <Link to="/play/cars">Validate stage</Link>
    </>
  );
}
