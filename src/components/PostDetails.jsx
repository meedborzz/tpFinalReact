import React, { useState, useEffect, memo } from 'react';
import { useTheme } from '../context/ThemeContext';

const getReadingTime = (text) => {
  if (!text) return 1;
  const wordCount = text.split(/\s+/).length;
  const time = Math.ceil(wordCount / 200);
  return time;
};

function PostDetails({ post, onClose, onTagClick, isBookmarked, onToggleBookmark }) {
  useTheme();
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  
  useEffect(() => {
    if (!post?.id) return;
    
    let isMounted = true;
    const fetchComments = async () => {
      try {
        setLoadingComments(true);
        const response = await fetch(`https://dummyjson.com/posts/${post.id}/comments`);
        if (!response.ok) throw new Error('Failed to fetch comments');
        const data = await response.json();
        if (isMounted) setComments(data.comments || []);
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setLoadingComments(false);
      }
    };
    
    fetchComments();
    
    return () => {
      isMounted = false;
    };
  }, [post?.id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: `Découvrez cet article : ${post.title}`,
          url: url
        });
      } catch (err) {
        console.log('Partage annulé ou échoué', err);
      }
    } else {
      navigator.clipboard.writeText(`${post.title}\n\n${url}`);
      setShareToast(true);
      setTimeout(() => setShareToast(false), 3000);
    }
  };

  if (!post) return null;
  
  return (
    <div className="fade-in mb-5">
      <div className="card glass-card border-0 overflow-hidden shadow-lg position-relative">
        <div className="position-absolute top-0 end-0 m-3 d-flex gap-2" style={{ zIndex: 10 }}>
          <button 
            className="btn btn-glass d-flex align-items-center justify-content-center hover-scale"
            onClick={handleShare}
            aria-label="Partager"
            title="Partager cet article"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          >
            <i className="bi bi-share-fill"></i>
          </button>
          
          <button 
            className="btn btn-glass d-flex align-items-center justify-content-center hover-scale"
            onClick={onToggleBookmark}
            aria-label="Favoris"
            title={isBookmarked ? "Retirer des favoris" : "Ajouter aux favoris"}
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          >
            <i className={`fs-5 ${isBookmarked ? 'bi bi-bookmark-heart-fill text-danger' : 'bi bi-bookmark-heart'}`}></i>
          </button>

          <button 
            className="btn btn-glass d-flex align-items-center justify-content-center hover-scale"
            onClick={onClose}
            aria-label="Fermer"
            title="Fermer l'article"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          >
            <i className="bi bi-x-lg fs-5"></i>
          </button>
        </div>

        {shareToast && (
          <div className="position-absolute top-0 start-50 translate-middle-x mt-4 badge bg-success p-3 rounded-pill shadow fade-in" style={{ zIndex: 20 }}>
            <i className="bi bi-check-circle-fill me-2"></i> Lien copié dans le presse-papiers !
          </div>
        )}

        <div className="post-cover">
          <h2 className="text-center px-4 w-100 text-truncate">{post.tags?.[0] || 'BLOG'}</h2>
        </div>
        
        <div className="card-body p-4 p-md-5">
          <div className="d-flex flex-wrap gap-2 mb-4">
            {(post.tags || []).map(tag => (
              <span 
                key={tag} 
                className="badge badge-custom fs-6 px-3 py-2"
                onClick={() => onTagClick && onTagClick(tag)}
                style={{ cursor: onTagClick ? 'pointer' : 'default' }}
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1 className="card-title fw-bold mb-4 display-6">{post.title}</h1>
          
          <div className="d-flex align-items-center mb-4 pb-4 border-bottom border-opacity-10 text-muted">
            <div className="d-flex align-items-center me-4">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px' }}>
                <i className="bi bi-person-fill fs-4"></i>
              </div>
              <div>
                <div className="fw-bold text-body">Utilisateur {post.userId}</div>
                <div className="small">Auteur</div>
              </div>
            </div>
            
            <div className="ms-auto d-flex gap-4">
              <div className="d-flex flex-column align-items-center">
                <div className="fw-bold text-body"><i className="bi bi-heart-fill text-danger me-1"></i> {post.reactions?.likes || post.reactions || 0}</div>
                <div className="small">Réactions</div>
              </div>
              <div className="d-flex flex-column align-items-center">
                <div className="fw-bold text-body"><i className="bi bi-clock-history me-1 text-primary"></i> {getReadingTime(post.body)} min</div>
                <div className="small">Lecture</div>
              </div>
            </div>
          </div>
          
          <div className="card-text fs-5 mb-5" style={{ lineHeight: 1.8 }}>
            {post.body}
          </div>
          
          {/* Section Commentaires */}
          <div className="mt-5 pt-4 border-top border-opacity-10">
            <h4 className="fw-bold mb-4">
              <i className="bi bi-chat-left-text me-2 text-primary"></i> 
              Commentaires ({comments.length})
            </h4>
            
            {loadingComments ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement des commentaires...</span>
                </div>
              </div>
            ) : comments.length > 0 ? (
              <div className="d-flex flex-column gap-3">
                {comments.map(comment => (
                  <div key={comment.id} className="d-flex gap-3 fade-in">
                    <div 
                      className="rounded-circle bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0" 
                      style={{ width: '40px', height: '40px' }}
                    >
                      <span className="fw-bold text-primary">{comment.user?.username?.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="bg-body-tertiary bg-opacity-50 p-3 rounded-4 flex-grow-1" style={{ border: '1px solid var(--glass-border)' }}>
                      <div className="fw-bold text-body mb-1">{comment.user?.fullName || comment.user?.username}</div>
                      <p className="mb-0 text-muted">{comment.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted fst-italic">Soyez le premier à commenter ! (API Simulation)</p>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default memo(PostDetails);