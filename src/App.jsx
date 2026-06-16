import React, { useState, useCallback } from 'react';
import './App.css';
import PostList from './components/PostList';
import PostSearch from './components/PostSearch';
import ThemeToggle from './components/ThemeToggle';
import { useTheme } from './context/ThemeContext';
import usePosts from './hooks/usePosts';
import useLocalStorage from './hooks/useLocalStorage';
import PostDetails from './components/PostDetails';
import ScrollToTop from './components/ScrollToTop';
import useBookmarks from './hooks/useBookmarks';

function AppContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  
  const [infiniteScroll, setInfiniteScroll] = useLocalStorage('infinite-scroll', true);
  const [viewMode, setViewMode] = useLocalStorage('view-mode', 'grid'); // 'grid' or 'list'
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  
  const {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
    availableTags,
    selectedPost,
    loadPostById,
    setSelectedPost
  } = usePosts({
    searchTerm,
    tag: selectedTag,
    limit: 10,
    infinite: infiniteScroll
  });
  
  const { isDark } = useTheme();
  
  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
    setSelectedTag('');
  }, []);
  
  const handleTagSelect = useCallback((tag) => {
    setSelectedTag(prevTag => prevTag === tag ? '' : tag);
    setSearchTerm('');
  }, []);
  
  const handlePostClick = useCallback((post) => {
    loadPostById(post.id);
  }, [loadPostById]);
  
  // Filtrer les posts affichés si showBookmarksOnly est actif
  const displayedPosts = showBookmarksOnly 
    ? posts.filter(post => bookmarks.includes(post.id))
    : posts;

  return (
    <div className={`container py-5 fade-in`}>
      <header className="mb-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <h1 className="display-4 fw-bolder mb-0" style={{ letterSpacing: '-1px' }}>Blog<span style={{ color: 'var(--primary-color)' }}>.</span></h1>
        
        <div className="d-flex align-items-center gap-4">
          <div className="form-check form-switch m-0">
            <input 
              className="form-check-input shadow-none" 
              type="checkbox" 
              id="infiniteScrollSwitch"
              checked={infiniteScroll}
              onChange={(e) => setInfiniteScroll(e.target.checked)}
            />
            <label className="form-check-label fw-medium" htmlFor="infiniteScrollSwitch">
              Défilement infini
            </label>
          </div>
          
          <button 
            className={`btn ${showBookmarksOnly ? 'btn-danger' : 'btn-outline-danger'} d-flex align-items-center gap-2`}
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            title="Afficher mes favoris"
          >
            <i className={showBookmarksOnly ? "bi bi-bookmark-heart-fill" : "bi bi-bookmark-heart"}></i>
            <span className="d-none d-sm-inline">Favoris ({bookmarks.length})</span>
          </button>

          <ThemeToggle />
        </div>
      </header>
      
      {/* Hero Banner Dynamique */}
      <div className="hero-banner text-center mb-5 fade-in">
        <h2 className="display-5 fw-bold mb-3">Découvrez nos derniers articles</h2>
        <p className="lead mb-0 opacity-75">
          Une collection de pensées, d'histoires et d'idées fascinantes.
        </p>
      </div>
      
      <main>
        <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-3">
          <div className="flex-grow-1" style={{ maxWidth: '800px' }}>
            <PostSearch 
              onSearch={handleSearchChange} 
              onTagSelect={handleTagSelect}
              availableTags={availableTags}
              selectedTag={selectedTag}
            />
          </div>
          
          <div className="btn-group mb-3 mb-md-0 shadow-sm rounded-3">
            <button 
              className={`btn ${viewMode === 'grid' ? 'btn-primary' : (isDark ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setViewMode('grid')}
              title="Vue Grille"
            >
              <i className="bi bi-grid-fill"></i> Grille
            </button>
            <button 
              className={`btn ${viewMode === 'list' ? 'btn-primary' : (isDark ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setViewMode('list')}
              title="Vue Liste"
            >
              <i className="bi bi-list-ul"></i> Liste
            </button>
          </div>
        </div>
        
        {error && (
          <div className="alert alert-danger glass-card fade-in border-danger border-start border-4" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
          </div>
        )}
        
        {selectedPost && (
          <PostDetails 
            post={selectedPost} 
            onClose={() => setSelectedPost(null)}
            onTagClick={handleTagSelect}
            isBookmarked={isBookmarked(selectedPost.id)}
            onToggleBookmark={() => toggleBookmark(selectedPost.id)}
          />
        )}
        
        {showBookmarksOnly && displayedPosts.length === 0 && !loading && (
          <div className="alert alert-info glass-card text-center py-5 border-0">
            <i className="bi bi-bookmark-heart display-4 d-block mb-3 text-muted"></i>
            <h4 className="fw-bold">Aucun favori</h4>
            <p className="text-muted mb-0">Vous n'avez pas encore ajouté d'articles à vos favoris.</p>
          </div>
        )}
        
        {(!showBookmarksOnly || displayedPosts.length > 0) && (
          <PostList 
            posts={displayedPosts}
            loading={loading && posts.length === 0}
            isFetchingNextPage={loading && posts.length > 0 && !showBookmarksOnly}
            hasMore={hasMore && !showBookmarksOnly}
            onLoadMore={loadMore}
            onPostClick={handlePostClick}
            onTagClick={handleTagSelect}
            infiniteScroll={infiniteScroll}
            viewMode={viewMode}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>
      
      <ScrollToTop />
      
      <footer className="pt-3 mt-4 text-center border-top">
        <p>
          TP React Hooks - Blog &middot; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
