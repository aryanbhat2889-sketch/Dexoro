import { Button } from '../components/Button';

export const NotFound = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <div className='flex flex-col max-w-7xl mx-auto'>
        <div className='text-3xl text-mint-500 flex justify-center leading-loose items-center font-bold tracking-wider'>
          404
        </div>
        <div className='text-xl flex justify-center items-center text-slate-500 font-bold tracking-wider'>
          Page Not Found
        </div>
        <div className='mt-5 pl-4 text-2md text-center max-w-sm mx-auto text-gray-500 font-light tracking-wide'>
          It looks like nothing was found at this location. Try
          another link or click the button below.
        </div>
        <div className='max-w-lg mt-5 mx-auto text-sm'>
          <Button />
        </div>
      </div>
    </div>
  );
};
