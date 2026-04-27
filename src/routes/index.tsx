import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import { MovieSearcher } from '@/pages/MovieSearcher/MovieSearcher';
import { MovieDetail } from '@/pages/MovieDetail/MovieDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <MovieSearcher />,
      },
      {
        path: 'movie/:id',
        element: <MovieDetail />,
      },
    ],
  },
]);
