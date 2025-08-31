import { Deposit } from './Deposit';
import { Hamburger } from './icons/Hamburger';

export const Navbar = () => {
  const balance = 1000;
  return (
    <div className='flex justify-center items-center w-full bg-black-500 h-14'>
      <div className='flex pl-3'>
        <Hamburger />
      </div>
      <div className='flex flex-1 ml-10 justify-center flex-col'>
        <div className='border border-transparent  px-1 py-0.5 text-xs text-green-300 bg-green-500 max-w-fit'>
          Demo
        </div>
        <div className='text-sm text-white mt-0.5'>{balance} USD</div>
      </div>
      <div className='mr-4'>
        <Deposit />
      </div>
    </div>
  );
};
