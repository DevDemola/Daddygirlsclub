import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="bg-light-surface py-section-lg">
      <div className="mx-auto max-w-3xl px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-primary">Page Not Found</h1>
        <p className="text-body-lg text-light-on-surface-variant">The page you requested does not exist.</p>
        <Link to="/" className="inline-flex rounded-full bg-light-primary px-gutter-xl py-gutter-md text-light-on-primary font-label text-label-lg">
          Return Home
        </Link>
      </div>
    </section>
  );
}
