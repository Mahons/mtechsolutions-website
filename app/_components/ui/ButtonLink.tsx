import Link from 'next/link';
import Icon from './Icon';

type Variant = 'primary' | 'secondary-dark' | 'secondary-light' | 'arrow';
type Size = 'sm' | 'md' | 'lg';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: 'calendar' | 'mail' | 'arrow-right' | 'linkedin';
  className?: string;
  'aria-label'?: string;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** One link component for every call to action. External links open in a new tab and say so. */
export default function ButtonLink({ href, children, variant = 'primary', size = 'md', icon, className = '', ...rest }: Props) {
  const cls =
    variant === 'arrow'
      ? `link-arrow ${className}`
      : `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : ''} ${className}`;
  const content = (
    <>
      {icon && icon !== 'arrow-right' ? <Icon name={icon} className="h-5 w-5 shrink-0" /> : null}
      <span>{children}</span>
      {variant === 'arrow' || icon === 'arrow-right' ? <Icon name="arrow-right" className="h-4 w-4 shrink-0" /> : null}
    </>
  );
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={rest['aria-label']}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith('mailto:')) {
    return <a href={href} className={cls} aria-label={rest['aria-label']}>{content}</a>;
  }
  return <Link href={href} className={cls} aria-label={rest['aria-label']}>{content}</Link>;
}
