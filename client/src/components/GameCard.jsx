import { useState } from 'react';
import './GameCard.css';

function GameCard({ game, discount = 0 }) {
    const [isHovered, setIsHovered] = useState(false);

    const originalPrice = game.price || 29.99;
    const discountedPrice = originalPrice * (1 - discount);

    return (
        <div
            className="game-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="game-card-header">
                <span className="game-era">{game.era || 'RETRO'}</span>
                {discount > 0 && (
                    <span className="discount-badge">
                        -{Math.round(discount * 100)}%
                    </span>
                )}
            </div>

            <div className="game-card-image-container">
                {game.image_url ? (
                    <img
                        src={game.image_url}
                        alt={game.title}
                        className="game-card-image sprite"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                ) : null}
                <div className="image-placeholder" style={{ display: game.image_url ? 'none' : 'flex' }}>
                    <div className="placeholder-text">
                        {game.title?.charAt(0) || '?'}
                    </div>
                </div>
            </div>

            <div className="game-card-content">
                <h3 className="game-card-title">{game.title || 'UNTITLED GAME'}</h3>

                {game.description && (
                    <p className="game-card-description">
                        {game.description.substring(0, 80)}...
                    </p>
                )}

                <div className="game-card-footer">
                    <div className="price-container">
                        {discount > 0 && (
                            <span className="original-price">
                                ${originalPrice.toFixed(2)}
                            </span>
                        )}
                        <span className="game-card-price">
                            ${discountedPrice.toFixed(2)}
                        </span>
                    </div>

                    <button className="btn btn-coin insert-coin-btn">
                        {isHovered ? '★ BUY NOW ★' : 'INSERT COIN'}
                    </button>
                </div>
            </div>

            {isHovered && (
                <div className="card-glow"></div>
            )}
        </div>
    );
}

export default GameCard;
