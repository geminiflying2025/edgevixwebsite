import { Link } from 'react-router-dom';

export function Logo({ dark }: { dark: boolean }) {
  const suffix = dark ? '-dark.png' : '.png';
  return (
    <Link to="/" aria-label="Edgevix Technology home" className="wordmark">
      <picture>
        <source media="(max-width: 700px)" srcSet={'/brand/short' + suffix} />
        <img src={'/brand/signature' + suffix} alt="Edgevix Technology" width="487" height="144" />
      </picture>
    </Link>
  );
}
