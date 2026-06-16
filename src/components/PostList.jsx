import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

// Helper pour calculer le temps de lecture
const getReadingTime = (text) => {
  if (!text) return 1;
  const wordCount = text.split(/\s+/).length;
  const time = Math.ceil(wordCount / 200); // 200 mots par minute en moyenne
  return time;
};

// Composant Skeleton pour le chargement
const PostSkeleton = ({ viewMode }) => (
  <div className={viewMode === 'grid' ? 'col-md-6 col-lg-4' : 'col-12'}>
    <div className={`card h-100 glass-card border-0 ${viewMode === 'list' ? 'flex-row' : ''}`}>
      <div className="card-body p-4 w-100">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text w-75"></div>
        <div className="mt-4 pt-3 border-top d-flex justify-content-between">
          <div className="skeleton skeleton-badge"></div>
          <div className="skeleton skeleton-badge"></div>
        </div>
      </div>
    </div>
  </div>
);

function PostList({
  posts = [],
  loading = false,
  isFetchingNextPage = false,
  hasMore = false,
  onLoadMore,
  onPostClick,
  onTagClick,
  infiniteScroll = true,
  viewMode = 'grid',
  isBookmarked,
  onToggleBookmark
}) {
  useTheme(); // Ensure theme triggers re-renders if necessary, though actually we don't use it directly here.
  
  const [ref, isIntersecting] = useIntersectionObserver({
    enabled: infiniteScroll && hasMore && !loading && !isFetchingNextPage,
    threshold: 0.5
  });
  
  React.useEffect(() => {
    if (isIntersecting && infiniteScroll && hasMore && !loading && !isFetchingNextPage) {
      onLoadMore();
    }
  }, [isIntersecting, infiniteScroll, hasMore, loading, isFetchingNextPage, onLoadMore]);
  
  const handlePostClick = React.useCallback((post) => {
    if (onPostClick) {
      onPostClick(post);
    }
  }, [onPostClick]);
  
  const handleTagClick = React.useCallback((e, tag) => {
    e.stopPropagation();
    if (onTagClick) {
      onTagClick(tag);
    }
  }, [onTagClick]);
  
  if (loading && posts.length === 0) {
    return (
      <div className={`row ${viewMode === 'grid' ? 'g-4' : 'g-3'}`}>
        {[1, 2, 3, 4, 5, 6].map(i => <PostSkeleton key={i} viewMode={viewMode} />)}
      </div>
    );
  }

  if (!loading && posts.length === 0) {
    return (
      <div className="alert alert-info glass-card text-center py-5 border-0">
        <i className="bi bi-search display-4 d-block mb-3 text-muted"></i>
        <h4 className="fw-bold">Aucun post trouvé</h4>
        <p className="text-muted mb-0">Essayez de modifier vos critères de recherche.</p>
      </div>
    );
  }
  
  return (
    <div className="post-list fade-in">
      <div className={`row ${viewMode === 'grid' ? 'g-4' : 'g-3'}`}>
        {posts.map(post => (
          <div key={post.id} className={viewMode === 'grid' ? 'col-md-6 col-lg-4' : 'col-12'}>
            <div 
              className={`card h-100 glass-card hover-scale border-0 ${viewMode === 'list' ? 'flex-sm-row align-items-center p-3' : ''}`}
              onClick={() => handlePostClick(post)}
              style={{ cursor: 'pointer' }}
            >
              <div className={`card-body ${viewMode === 'list' ? 'p-2 p-sm-4 w-100' : 'p-4'}`}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="card-title fw-bold fs-5 mb-0 pe-3" style={{ lineHeight: 1.4 }}>
                    {post.title}
                  </h5>
                  <button 
                    className="btn btn-sm btn-link text-decoration-none p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleBookmark) onToggleBookmark(post.id);
                    }}
                    aria-label="Toggle Bookmark"
                  >
                    <i className={`fs-5 ${isBookmarked && isBookmarked(post.id) ? 'bi bi-bookmark-heart-fill text-danger' : 'bi bi-bookmark-heart text-muted'}`}></i>
                  </button>
                </div>
                
                <p className={`card-text text-muted mb-3 ${viewMode === 'list' ? 'text-truncate-2' : ''}`} 
                   style={viewMode === 'grid' ? { display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' } : {}}>
                  {post.body}
                </p>
                
                <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top border-opacity-10">
                  <div className="d-flex flex-wrap gap-2">
                    {(post.tags || []).slice(0, 2).map(tag => (
                      <span 
                        key={tag} 
                        className="badge badge-custom"
                        onClick={(e) => handleTagClick(e, tag)}
                      >
                        #{tag}
                      </span>
                    ))}
                    {(post.tags && post.tags.length > 2) && (
                      <span className="badge bg-secondary opacity-75 rounded-pill">+{post.tags.length - 2}</span>
                    )}
                  </div>
                  
                  <div className="text-muted small d-flex align-items-center fw-medium" title="Temps de lecture">
                    <i className="bi bi-clock me-1"></i> {getReadingTime(post.body)} min
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {isFetchingNextPage && (
        <div className={`row mt-4 ${viewMode === 'grid' ? 'g-4' : 'g-3'}`}>
          {[1, 2, 3].map(i => <PostSkeleton key={`fetch-${i}`} viewMode={viewMode} />)}
        </div>
      )}
      
      {infiniteScroll && hasMore && !loading && !isFetchingNextPage && (
        <div ref={ref} style={{ height: '40px', margin: '20px 0' }}></div>
      )}
      
      {!infiniteScroll && hasMore && !loading && !isFetchingNextPage && (
        <div className="text-center mt-5 mb-3">
          <button 
            className="btn btn-gradient px-4 py-2 fs-5"
            onClick={onLoadMore}
          >
            Afficher plus d'articles <i className="bi bi-arrow-down-circle ms-2"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(PostList);