import { Link } from 'react-router-dom';

export function Logo({ dark }: { dark: boolean }) {
  const suffix = dark ? '-night-v3.svg' : '-v3.svg';
  return (
    <Link to="/" aria-label="Edgevix Technology home" className="wordmark">
      <picture>
        <source media="(max-width: 700px)" srcSet={'/brand/compact' + suffix} />
        <img src={'/brand/wordmark' + suffix} alt="Edgevix Technology" width="1371" height="400" />
      </picture>
    </Link>
  );
}
