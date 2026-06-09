import { useAppDispatch, useAppSelector } from './redux';
import { toggleFavorite } from '../store/favoritesSlice';

export function useFavorites() {
  const ids = useAppSelector((s) => s.favorites.ids);
  const dispatch = useAppDispatch();
  return {
    ids,
    isFavorite: (id: string) => ids.includes(id),
    toggle: (id: string) => dispatch(toggleFavorite(id)),
  };
}
