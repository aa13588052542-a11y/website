import { Link } from 'react-router'

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Red Dragon Hardware home">
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-type">
        <span className="brand-name">RED DRAGON</span>
        <span className="brand-sub">HARDWARE</span>
      </span>
    </Link>
  )
}
