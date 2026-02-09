import pool from './config/database.js';

const retroGames = [
    {
        title: 'PAC-MAN',
        description: 'The legendary maze chase game! Guide Pac-Man through the maze, eating pellets and avoiding ghosts. Eat power pellets to turn the tables!',
        price: 29.99,
        image_url: '/images/pacman.png',
        category: 'Arcade',
        era: 'arcade',
        stock: 50,
        year_released: 1980,
        platform: 'Arcade'
    },
    {
        title: 'Space Invaders',
        description: 'Defend Earth from waves of descending aliens! The original shoot-em-up that started it all. Destroy the invaders before they reach the ground!',
        price: 24.99,
        image_url: '/images/space-invaders.png',
        category: 'Shooter',
        era: 'arcade',
        stock: 45,
        year_released: 1978,
        platform: 'Arcade'
    },
    {
        title: 'Donkey Kong',
        description: 'Jump over barrels and climb ladders to rescue the damsel in distress! The game that introduced Mario to the world.',
        price: 34.99,
        image_url: '/images/donkey-kong.png',
        category: 'Platform',
        era: 'arcade',
        stock: 40,
        year_released: 1981,
        platform: 'Arcade'
    },
    {
        title: 'Super Mario Bros.',
        description: 'The most iconic platformer of all time! Run, jump, and stomp your way through the Mushroom Kingdom to rescue Princess Peach.',
        price: 49.99,
        image_url: '/images/super-mario.png',
        category: 'Platform',
        era: '8-bit',
        stock: 100,
        year_released: 1985,
        platform: 'NES'
    },
    {
        title: 'The Legend of Zelda',
        description: 'An epic adventure awaits! Explore dungeons, solve puzzles, and save Princess Zelda in this groundbreaking action-adventure game.',
        price: 54.99,
        image_url: '/images/zelda.png',
        category: 'Adventure',
        era: '8-bit',
        stock: 80,
        year_released: 1986,
        platform: 'NES'
    },
    {
        title: 'Sonic the Hedgehog',
        description: "Gotta go fast! Race through loop-de-loops and collect rings in SEGA's answer to Mario. Speed is the name of the game!",
        price: 39.99,
        image_url: '/images/sonic.png',
        category: 'Platform',
        era: '16-bit',
        stock: 75,
        year_released: 1991,
        platform: 'Genesis'
    },
    {
        title: 'Street Fighter II',
        description: 'The fighting game that defined a generation! Choose from 8 world warriors and battle your way to become the champion.',
        price: 44.99,
        image_url: '/images/street-fighter.png',
        category: 'Fighting',
        era: '16-bit',
        stock: 60,
        year_released: 1991,
        platform: 'Arcade'
    },
    {
        title: 'Tetris',
        description: 'The addictive puzzle game that never gets old! Rotate and stack falling blocks to clear lines. Simple to learn, impossible to master.',
        price: 19.99,
        image_url: '/images/tetris.png',
        category: 'Puzzle',
        era: '8-bit',
        stock: 120,
        year_released: 1984,
        platform: 'Multi-platform'
    },
    {
        title: 'Mega Man 2',
        description: 'The Blue Bomber is back! Battle through challenging stages, defeat Robot Masters, and steal their powers.',
        price: 34.99,
        image_url: '/images/megaman.png',
        category: 'Platform',
        era: '8-bit',
        stock: 55,
        year_released: 1988,
        platform: 'NES'
    },
    {
        title: 'Galaga',
        description: 'The classic space shooter! Destroy alien formations and dodge their attacks. Can you rescue your captured fighter?',
        price: 22.99,
        image_url: '/images/galaga.png',
        category: 'Shooter',
        era: 'arcade',
        stock: 50,
        year_released: 1981,
        platform: 'Arcade'
    },
    {
        title: 'Castlevania',
        description: 'Enter Dracula\'s castle as Simon Belmont! Whip your way through hordes of monsters in this gothic horror action game.',
        price: 39.99,
        image_url: '/images/castlevania.png',
        category: 'Action',
        era: '8-bit',
        stock: 45,
        year_released: 1986,
        platform: 'NES'
    },
    {
        title: 'Mortal Kombat',
        description: 'Fight! The brutal fighting game with digitized graphics and fatalities. Choose your fighter and finish them!',
        price: 44.99,
        image_url: '/images/mortal-kombat.png',
        category: 'Fighting',
        era: '16-bit',
        stock: 65,
        year_released: 1992,
        platform: 'Arcade'
    }
];

async function seedDatabase() {
    const client = await pool.connect();

    try {
        console.log('🌱 Starting database seed...');

        // Clear existing data
        await client.query('DELETE FROM games');
        console.log('✓ Cleared existing games');

        // Insert retro games
        for (const game of retroGames) {
            await client.query(
                `INSERT INTO games (title, description, price, image_url, category, era, stock, year_released, platform) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                [
                    game.title,
                    game.description,
                    game.price,
                    game.image_url,
                    game.category,
                    game.era,
                    game.stock,
                    game.year_released,
                    game.platform
                ]
            );
            console.log(`✓ Added: ${game.title}`);
        }

        console.log(`\n🎮 Successfully seeded ${retroGames.length} retro games!`);
        console.log('✨ Database is ready for action!');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        client.release();
        await pool.end();
    }
}

seedDatabase();
