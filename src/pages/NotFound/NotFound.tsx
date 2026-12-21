import { Link } from 'react-router-dom';

export function NotFound() {
  return <main className="session"><h1>Page not found</h1><Link to="/">Back to your groups</Link></main>;
}
