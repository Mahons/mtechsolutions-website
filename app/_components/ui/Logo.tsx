import Image from 'next/image';

/**
 * The supplied logo (1217 x 182). On dark grounds it is shown in white with a CSS filter,
 * until a proper reversed logo file is supplied.
 */
export default function Logo({ tone = 'dark', className = 'h-6 w-auto' }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="MTechSolutions"
      width={1217}
      height={182}
      priority
      className={`${className} ${tone === 'dark' ? 'brightness-0 invert' : ''}`}
    />
  );
}
