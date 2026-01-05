import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const SlotGamesPage = lazy(() => import('../pages/slot-games/page'));
const LiveCasinoPage = lazy(() => import('../pages/live-casino/page'));
const SportsbookPage = lazy(() => import('../pages/sportsbook/page'));
const ArcadeGamesPage = lazy(() => import('../pages/arcade-games/page'));
const TableGamesPage = lazy(() => import('../pages/table-games/page'));
const LotteryPage = lazy(() => import('../pages/lottery/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/slot-games',
    element: <SlotGamesPage />,
  },
  {
    path: '/live-casino',
    element: <LiveCasinoPage />,
  },
  {
    path: '/sportsbook',
    element: <SportsbookPage />,
  },
  {
    path: '/arcade-games',
    element: <ArcadeGamesPage />,
  },
  {
    path: '/table-games',
    element: <TableGamesPage />,
  },
  {
    path: '/lottery',
    element: <LotteryPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;