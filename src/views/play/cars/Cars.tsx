import { useStageStore } from '@/store/useStageStore.ts';
import { Link } from 'react-router-dom';

export function Cars() {
  const groups = [
    {
      id: 'wrc',
      name: 'WRC',
      cars: [
        {
          id: 'Ford',
          name: 'Anglia',
        },
      ],
    },
    {
      id: 'b',
      name: 'Group B',
      cars: [
        {
          id: 'Peugeot',
          name: '205',
        },
        {
          id: 'Lancia',
          name: 'Delta',
        },
        {
          id: 'Audi',
          name: 'Quattro',
        },
      ],
    },
  ];

  const group = useStageStore((s) => s.group);
  const setGroup = useStageStore((s) => s.setGroup);

  const car = useStageStore((s) => s.car);
  const setCar = useStageStore((s) => s.setCar);

  return (
    <>
      <pre>{JSON.stringify(group)}</pre>
      {groups.map((c) => {
        return <div onClick={() => setGroup(c)}>{c.id}</div>;
      })}

      {group && (
        <>
          {group.cars.map((car) => {
            return (
              <div
                onClick={() => {
                  setCar(car);
                }}
              >
                {car.name}
              </div>
            );
          })}
        </>
      )}

      {car && (
        <>
          <pre>{JSON.stringify(car)}</pre>
          <Link to="/play/game">Play !</Link>
        </>
      )}
    </>
  );
}
