import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

export default function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage('blog-bookmarks', []);

  const toggleBookmark = useCallback((postId) => {
    setBookmarks(prev => {
      if (prev.includes(postId)) {
        return prev.filter(id => id !== postId);
      } else {
        return [...prev, postId];
      }
    });
  }, [setBookmarks]);

  const isBookmarked = useCallback((postId) => {
    return bookmarks.includes(postId);
  }, [bookmarks]);

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked
  };
}
