import { Button } from './Button';

export function Feedback({ error, retry }: { error?: string; retry?: () => void }) {
  if (!error) return null;
  return <div className="error" role="alert"><span>{error}</span>{retry && <Button variant="secondary" onClick={retry}>Try again</Button>}</div>;
}
