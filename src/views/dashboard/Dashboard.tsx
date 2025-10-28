import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <button
        onClick={() => {
          navigate('play');
        }}
      >
        Play
      </button>
    </>
  );
}
