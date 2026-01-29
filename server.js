const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'calculations.json');

// Middleware
app.use(cors());
app.use(express.json({ limit: '500mb' })); // Increase limit for base64 images and large iteration histories
app.use(express.urlencoded({ limit: '500mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from public folder

// Initialize data file if it doesn't exist
async function initializeDataFile() {
    try {
        await fs.access(DATA_FILE);
    } catch (error) {
        // File doesn't exist, create it with empty array
        await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
        console.log('Created calculations.json file');
    }
}

// Read data from JSON file
async function readData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading data:', error);
        return [];
    }
}

// Write data to JSON file
async function writeData(data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing data:', error);
        return false;
    }
}

// API Routes

// Get all calculations
app.get('/api/calculations', async (req, res) => {
    try {
        const calculations = await readData();
        res.json(calculations);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read calculations' });
    }
});

// Get single calculation by ID
app.get('/api/calculations/:id', async (req, res) => {
    try {
        const calculations = await readData();
        const calculation = calculations.find(calc => calc.id === req.params.id);
        
        if (calculation) {
            res.json(calculation);
        } else {
            res.status(404).json({ error: 'Calculation not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to read calculation' });
    }
});

// Create new calculation
app.post('/api/calculations', async (req, res) => {
    try {
        const calculations = await readData();
        const newCalculation = {
            id: Date.now().toString(),
            name: req.body.name || 'New Calculation',
            totalBudget: 0,
            items: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        calculations.push(newCalculation);
        await writeData(calculations);
        res.status(201).json(newCalculation);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create calculation' });
    }
});

// Update calculation
app.put('/api/calculations/:id', async (req, res) => {
    try {
        const calculations = await readData();
        const index = calculations.findIndex(calc => calc.id === req.params.id);
        
        if (index === -1) {
            return res.status(404).json({ error: 'Calculation not found' });
        }
        
        calculations[index] = {
            ...calculations[index],
            ...req.body,
            id: req.params.id, // Ensure ID doesn't change
            updatedAt: new Date().toISOString()
        };
        
        await writeData(calculations);
        res.json(calculations[index]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update calculation' });
    }
});

// Delete calculation
app.delete('/api/calculations/:id', async (req, res) => {
    try {
        let calculations = await readData();
        const originalLength = calculations.length;
        calculations = calculations.filter(calc => calc.id !== req.params.id);
        
        if (calculations.length === originalLength) {
            return res.status(404).json({ error: 'Calculation not found' });
        }
        
        await writeData(calculations);
        res.json({ message: 'Calculation deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete calculation' });
    }
});

// Start server
async function startServer() {
    await initializeDataFile();
    app.listen(PORT, () => {
        console.log(`
╔═══════════════════════════════════════════╗
║  Budget Distribution App Server Running   ║
╠═══════════════════════════════════════════╣
║  URL: http://localhost:${PORT}               ║
║  Data File: calculations.json             ║
╚═══════════════════════════════════════════╝
        `);
    });
}

startServer();
