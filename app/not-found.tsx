import css from './Home.module.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NoteHub | Page not found',
  description: 'The page does not exist or has been deleted.',
  openGraph: {
    title: 'NoteHub | Page not found',
    description: 'The page does not exist or has been deleted.',
    url: 'https://notehub.app/404',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      },
    ],
  },
};

const NotFound = () => {
    return (
        <div className={css.container}>
            <h1 className={css.title}>404 - Page not found</h1>
            <p className={css.description}>Sorry, the page you are looking for does not exist.</p>

        </div>
    )
 
};
export default NotFound;
