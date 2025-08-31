import { Hamburger } from './icons/Hamburger';
import { NavButton } from './NavButton';

export const Navbar = () => {
  const balance = 1000;
  return (
    <div className='flex justify-center items-center w-full bg-black-500 h-14 md:h-12'>
      <div className='flex pl-3 md:hidden'>
        <button>
          <Hamburger />
        </button>
      </div>
      <div className=' hidden md:flex ml-10 text-white text-shadow-lg'>
        BTC
      </div>
      <div className='flex flex-1 ml-10 justify-center flex-col md:flex-row-reverse md:gap-3'>
        <div className='border border-transparent  px-1 py-0.5 text-xs text-green-300 bg-green-500 max-w-fit'>
          Demo
        </div>
        <div className='text-sm text-white mt-0.5 text-shadow-lg'>
          {balance} USD
        </div>
      </div>
      <div className='mr-4 md:hidden'>
        <NavButton>Deposit</NavButton>
      </div>
      <div className='gap-4 hidden md:flex mr-5'>
        <NavButton className={'bg-red-500 text-xs'}>
          Buy 10000
        </NavButton>
        <NavButton className={'bg-blue-500 text-xs'}>
          Sell 10000
        </NavButton>
      </div>
    </div>
  );
};
