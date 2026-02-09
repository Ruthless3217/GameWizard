import pool from '../config/database.js';

// Get all games with optional filtering
export const getAllGames = async (req, res) => {
    try {
        const { category, era, search } = req.query;

        let query = 'SELECT * FROM games WHERE 1=1';
        const params = [];
        let paramCount = 1;

        if (category) {
            query += ` AND category = $${paramCount}`;
            params.push(category);
            paramCount++;
        }

        if (era) {
            query += ` AND era = $${paramCount}`;
            params.push(era);
            paramCount++;
        }

        if (search) {
            query += ` AND (title ILIKE $${paramCount} OR description ILIKE $${paramCount})`;
            params.push(`%${search}%`);
            paramCount++;
        }

        query += ' ORDER BY created_at DESC';

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching games:', error);
        res.status(500).json({ error: 'Failed to fetch games' });
    }
};

// Get single game by ID
export const getGameById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM games WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Game not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error fetching game:', error);
        res.status(500).json({ error: 'Failed to fetch game' });
    }
};

// Add new game (admin function)
export const addGame = async (req, res) => {
    try {
        const { title, description, price, image_url, category, era, stock, year_released, platform } = req.body;

        const result = await pool.query(
            `INSERT INTO games (title, description, price, image_url, category, era, stock, year_released, platform) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
            [title, description, price, image_url, category, era, stock, year_released, platform]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error adding game:', error);
        res.status(500).json({ error: 'Failed to add game' });
    }
};

// Update game
export const updateGame = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, price, image_url, category, era, stock, year_released, platform } = req.body;

        const result = await pool.query(
            `UPDATE games 
       SET title = $1, description = $2, price = $3, image_url = $4, category = $5, 
           era = $6, stock = $7, year_released = $8, platform = $9
       WHERE id = $10 RETURNING *`,
            [title, description, price, image_url, category, era, stock, year_released, platform, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Game not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error updating game:', error);
        res.status(500).json({ error: 'Failed to update game' });
    }
};

// Delete game
export const deleteGame = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM games WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Game not found' });
        }

        res.json({ message: 'Game deleted successfully' });
    } catch (error) {
        console.error('Error deleting game:', error);
        res.status(500).json({ error: 'Failed to delete game' });
    }
};
