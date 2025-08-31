import { cn } from '../lib/utils';

type ButtonProps = {
  className?: string;
  children: string;
};

export const NavButton = (props: ButtonProps) => {
  return (
    <button
      className={cn(
        'bg-gray-500 text-white border border-transparent rounded-sm px-3.5 py-1 text-[14px] font-light tracking-wide',
        props.className
      )}
    >
      {props.children}
    </button>
  );
};
