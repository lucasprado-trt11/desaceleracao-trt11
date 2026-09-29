import type { Metadata } from 'next';
import { FavoriteList } from '@/components/account/FavoriteList';

export const metadata: Metadata = { title: 'Favoritos' };

export default function Favoritos() {
  return <FavoriteList />;
}
