import { Link } from 'react-router-dom';

export const Button = () => {
  return (
    <Link
      to='/dashboard'
      className='bg-orange-500 text-sm text-white font-normal rounded-full border px-6 py-3'
    >
      BACK TO HOME
    </Link>
  );
};
