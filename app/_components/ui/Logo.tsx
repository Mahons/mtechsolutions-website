import Image from 'next/image';

/**
 * The supplied logo (1217 x 182). On dark grounds the reversed version is used:
 * the same artwork, with the navy wordmark changed to white and the blue mark unchanged.
 */
export default function Logo({ tone = 'dark', className = 'h-6 w-auto' }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Image
      src={tone === 'dark' ? '/logo-white.png' : '/logo.png'}
      alt="MTechSolutions"
      width={1217}
      height={182}
      priority
      className={className}
    />
  );
}
