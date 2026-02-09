import { useState } from 'react';
import './Header.css';

function Header({ konamiActivated, onLogoClick }) {
    const [clickCount, setClickCount] = useState(0);

    const handleLogoClick = () => {
        const newCount = clickCount + 1;
        setClickCount(newCount);

        // Easter egg: 5 clicks reveals Pac-Man game
        if (newCount === 5) {
            onLogoClick();
            setClickCount(0);
        }
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <h1 className="logo" onClick={handleLogoClick}>
                        <span className="logo-bracket">[</span>
                        RETRO-GRADE
                        <span className="logo-bracket">]</span>
                    </h1>

                    {konamiActivated && (
                        <div className="konami-badge">
                            <span className="badge-text">
                                ⚡ KONAMI CODE ACTIVE!
                                <br />
                                30% OFF ALL GAMES!
                            </span>
                        </div>
                    )}

                    <nav className="nav">
                        <button className="btn btn-primary nav-btn">
                            GAMES
                        </button>
                        <button className="btn btn-secondary nav-btn">
                            CART
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;
