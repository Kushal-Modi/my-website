const express = require('express');
const app = express();
const port = 3000;
const host = '0.0.0.0'; // Listen on all network interfaces

// Serve static files from the 'public' folder
app.use(express.static('public'));

// Start the server
app.listen(port, host, () => {
  console.log(`Website running at http://${host}:${port}`);
});
