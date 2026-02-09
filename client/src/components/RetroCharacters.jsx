import './RetroCharacters.css';

function RetroCharacters() {
    return (
        <div className="retro-characters">
            {/* Pac-Man chomping across the screen */}
            <div className="pacman-container">
                <div className="pacman"></div>
                <div className="ghost ghost-red"></div>
                <div className="ghost ghost-pink"></div>
                <div className="ghost ghost-cyan"></div>
            </div>

            {/* Space Invaders formation */}
            <div className="space-invaders">
                <div className="invader"></div>
                <div className="invader"></div>
                <div className="invader"></div>
            </div>

            {/* Floating coins */}
            <div className="floating-coins">
                <div className="coin"></div>
                <div className="coin"></div>
                <div className="coin"></div>
            </div>
        </div>
    );
}

export default RetroCharacters;
