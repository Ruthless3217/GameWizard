import { useState, useEffect } from 'react';
import axios from 'axios';
import GameCard from '../components/GameCard';
import './HomePage.css';

function HomePage({ konamiDiscount }) {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchGames();
    }, [filter, searchTerm]);

    const fetchGames = async () => {
        try {
            setLoading(true);
            const params = {};
            if (filter !== 'all') params.era = filter;
            if (searchTerm) params.search = searchTerm;

            const response = await axios.get('http://localhost:5000/api/games', { params });
            setGames(response.data);
        } catch (error) {
            console.error('Error fetching games:', error);
            // Use mock data if backend isn't running
            setGames(getMockGames());
        } finally {
            setLoading(false);
        }
    };

    const getMockGames = () => [
        { id: 1, title: 'PAC-MAN', price: 29.99, era: 'arcade', category: 'Arcade' },
        { id: 2, title: 'Space Invaders', price: 24.99, era: 'arcade', category: 'Shooter' },
        { id: 3, title: 'Super Mario Bros.', price: 49.99, era: '8-bit', category: 'Platform' },
        { id: 4, title: 'Sonic the Hedgehog', price: 39.99, era: '16-bit', category: 'Platform' },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title glow-text">
                            WELCOME TO THE
                            <br />
                            <span className="hero-subtitle">ARCADE</span>
                        </h1>
                        <p className="hero-description">
                            Step into the golden age of gaming. Classic titles from the 80s and 90s!
                        </p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-value">1980s</div>
                                <div className="stat-label">ARCADE ERA</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">100+</div>
                                <div className="stat-label">GAMES</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">∞</div>
                                <div className="stat-label">FUN</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="filter-section container">
                <h2 className="section-title">
                    [ BROWSE GAMES ]
                </h2>

                <div className="filters">
                    <div className="filter-buttons">
                        <button
                            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('all')}
                        >
                            ALL GAMES
                        </button>
                        <button
                            className={`btn ${filter === 'arcade' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('arcade')}
                        >
                            ARCADE
                        </button>
                        <button
                            className={`btn ${filter === '8-bit' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('8-bit')}
                        >
                            8-BIT
                        </button>
                        <button
                            className={`btn ${filter === '16-bit' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('16-bit')}
                        >
                            16-BIT
                        </button>
                    </div>

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="SEARCH GAMES..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>
            </section>

            {/* Games Grid */}
            <section className="games-section container">
                {loading ? (
                    <div className="loading">LOADING...</div>
                ) : (
                    <div className="games-grid">
                        {games.map(game => (
                            <GameCard
                                key={game.id}
                                game={game}
                                discount={konamiDiscount ? 0.3 : 0}
                            />
                        ))}
                    </div>
                )}

                {!loading && games.length === 0 && (
                    <div className="no-games">
                        <p>NO GAMES FOUND</p>
                        <p className="insert-coin">TRY DIFFERENT FILTERS</p>
                    </div>
                )}
            </section>
        </div>
    );
}

export default HomePage;
