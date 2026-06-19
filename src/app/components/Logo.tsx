import { Palette } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo = ({ className = '', size = 'md' }: LogoProps) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <Palette
          className={`${size === 'sm' ? 'w-6 h-6' : size === 'md' ? 'w-8 h-8' : 'w-12 h-12'} text-[#7C3AED]`}
          strokeWidth={2.5}
        />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#EC4899] rounded-full" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${sizes[size]} font-bold bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316] bg-clip-text text-transparent`}>
          Doodle Arts
        </span>
        <span className="text-xs text-muted-foreground tracking-wider">WEAR YOUR CREATIVITY</span>
      </div>
    </div>
  );
};
