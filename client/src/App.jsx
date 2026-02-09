import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Header from './components/Header';
import RetroCharacters from './components/RetroCharacters';
import KonamiCode from './components/KonamiCode';
import HiddenPacMan from './components/HiddenPacMan';

function App() {
    const [konamiActivated, setKonamiActivated] = useState(false);
    const [showPacMan, setShowPacMan] = useState(false);

    return (
        <Router>
            <div className="App">
                <KonamiCode onActivate={() => setKonamiActivated(true)} />
                <HiddenPacMan show={showPacMan} onClose={() => setShowPacMan(false)} />

                <Header
                    konamiActivated={konamiActivated}
                    onLogoClick={() => setShowPacMan(true)}
                />

                <RetroCharacters />

                <main>
                    <Routes>
                        <Route path="/" element={<HomePage konamiDiscount={konamiActivated} />} />
                    </Routes>
                </main>

                <footer style={{
                    textAlign: 'center',
                    padding: '2rem',
                    marginTop: '3rem',
                    borderTop: '3px solid var(--neon-cyan)',
                    fontFamily: 'Press Start 2P, cursive',
                    fontSize: '0.8rem'
                }}>
                    <p style={{ color: 'var(--neon-cyan)' }}>
                        © 2026 RETRO-GRADE GAME SHOP
                    </p>
                    <p className="insert-coin" style={{ marginTop: '1rem', fontSize: '0.7rem' }}>
                        INSERT COIN TO CONTINUE
                    </p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
