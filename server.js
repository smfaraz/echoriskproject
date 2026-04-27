const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = __dirname;

app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'echo-risk-static',
        state: 'none'
    });
});

app.use(express.static(publicDir));

app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ message: 'No stateful API is enabled for this website' });
    }

    return res.status(404).sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Echo Risk static site running at http://localhost:${PORT}`);
});
