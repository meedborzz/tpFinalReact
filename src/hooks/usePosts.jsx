import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import useDebounce from './useDebounce';

function usePosts({ searchTerm = '', tag = '', limit = 10, infinite = true } = {}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [total, setTotal] = useState(0);
  const skipRef = useRef(0);
  
  const [selectedPost, setSelectedPost] = useState(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  const buildApiUrl = useCallback((currentSkip = 0) => {
    let url = 'https://dummyjson.com/posts';
    
    if (debouncedSearchTerm) {
      url += `/search?q=${debouncedSearchTerm}&`;
    } else if (tag) {
      url += `/tag/${tag}?`;
    } else {
      url += '?';
    }
    
    url += `limit=${limit}&skip=${currentSkip}`;
    return url;
  }, [debouncedSearchTerm, tag, limit]);
  
  const fetchPosts = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      
      if (reset) {
        skipRef.current = 0;
      }
      
      const response = await fetch(buildApiUrl(skipRef.current));
      
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des posts');
      }
      
      const data = await response.json();
      
      if (reset) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      
      setTotal(data.total);
      skipRef.current += limit;
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [buildApiUrl, limit]);
  
  useEffect(() => {
    fetchPosts(true);
  }, [debouncedSearchTerm, tag, fetchPosts]);
  
  const loadMore = useCallback(() => {
    if (!loading && posts.length < total) {
      fetchPosts(false);
    }
  }, [loading, posts.length, total, fetchPosts]);
  
  const availableTags = useMemo(() => {
    const tags = posts.flatMap(post => post.tags || []);
    return [...new Set(tags)];
  }, [posts]);
  
  const loadPostById = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`https://dummyjson.com/posts/${id}`);
      if (!response.ok) throw new Error('Erreur lors du chargement du post');
      const data = await response.json();
      setSelectedPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return {
    posts,
    loading,
    error,
    total,
    hasMore: posts.length < total,
    loadMore,
    availableTags,
    selectedPost,
    loadPostById,
    setSelectedPost
  };
}

export default usePosts;