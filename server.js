const express = require('express');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// In-memory storage
let users = [
    { _id: '1', name: 'Admin', email: 'admin@game.com', score: 100, role: 'admin', banned: false },
    { _id: '2', name: 'Test', email: 'test@game.com', score: 50, role: 'user', banned: false }
];

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// Login
app.post('/api/login', (req, res) => {
    const { email, name } = req.body;
    if (!email || !name) return res.status(400).json({ success: false, error: 'Required fields' });
    
    let user = users.find(u => u.email === email);
    if (!user) {
        user = { _id: 'u' + Date.now(), name, email, score: 0, role: 'user', banned: false };
        users.push(user);
        console.log('✅ New user:', name);
    }
    res.json({ success: true, ...user });
});

// Register
app.post('/api/register', (req, res) => {
    const { email, name } = req.body;
    if (!email || !name) return res.status(400).json({ success: false, error: 'Required' });
    if (users.some(u => u.email === email)) return res.status(400).json({ success: false, error: 'Exists' });
    
    const user = { _id: 'u' + Date.now(), name, email, score: 0, role: 'user', banned: false };
    users.push(user);
    console.log('✅ Registered:', name);
    res.json({ success: true, ...user });
});

// Admin users
app.get('/api/admin/users', (req, res) => res.json({ success: true, users }));

// Ban user
app.post('/api/admin/toggle-ban', (req, res) => {
    const { email } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ success: false, error: 'Not found' });
    user.banned = !user.banned;
    res.json({ success: true, user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 MehdiGame on http://localhost:${PORT}`);
});
