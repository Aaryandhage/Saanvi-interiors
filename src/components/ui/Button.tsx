import Link from 'next/link';

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
}

export function Button({ href, children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 uppercase tracking-[0.2em] text-xs font-medium transition-all duration-300";
  
  const variants = {
    primary: "bg-sa-charcoal text-sa-beige hover:bg-sa-gold hover:text-sa-charcoal",
    outline: "border border-sa-charcoal text-sa-charcoal hover:bg-sa-charcoal hover:text-sa-beige",
    ghost: "text-sa-charcoal hover:text-sa-gold",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} onClick={onClick}>
      {children}
    </button>
  );
}
