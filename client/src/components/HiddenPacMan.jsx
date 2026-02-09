import { useEffect, useState, useCallback } from 'react';
import './HiddenPacMan.css';

function HiddenPacMan({ show, onClose }) {
    const [score, setScore] = useState(0);
    const [pacmanPos, setPacmanPos] = useState({ x: 50, y: 50 });
    const [direction, setDirection] = useState('right');

    useEffect(() => {
        if (!show) return;

        const handleKeyDown = (e) => {
            e.preventDefault();
            switch (e.key) {
                case 'ArrowUp':
                    setDirection('up');
                    setPacmanPos(prev => ({ ...prev, y: Math.max(0, prev.y - 5) }));
                    break;
                case 'ArrowDown':
                    setDirection('down');
                    setPacmanPos(prev => ({ ...prev, y: Math.min(90, prev.y + 5) }));
                    break;
                case 'ArrowLeft':
                    setDirection('left');
                    setPacmanPos(prev => ({ ...prev, x: Math.max(0, prev.x - 5) }));
                    break;
                case 'ArrowRight':
                    setDirection('right');
                    setPacmanPos(prev => ({ ...prev, x: Math.min(90, prev.x + 5) }));
                    break;
                case 'Escape':
                    onClose();
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div className="pacman-overlay">
            <div className="pacman-modal">
                <div className="pacman-header">
                    <h2>🎮 SECRET PAC-MAN GAME! 🎮</h2>
                    <p>Use arrow keys to move</p>
                    <p className="score">SCORE: {score.toString().padStart(5, '0')}</p>
                </div>

                <div className="pacman-game-area">
                    <div
                        className={`pacman-player pacman-${direction}`}
                        style={{
                            left: `${pacmanPos.x}%`,
                            top: `${pacmanPos.y}%`
                        }}
                    >
                    </div>

                    <div className="game-pellets">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="pellet"
                                style={{
                                    left: `${(i % 5) * 20 + 10}%`,
                                    top: `${Math.floor(i / 5) * 25 + 12}%`
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="pacman-footer">
                    <button className="btn btn-secondary" onClick={onClose}>
                        CLOSE (ESC)
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HiddenPacMan;
