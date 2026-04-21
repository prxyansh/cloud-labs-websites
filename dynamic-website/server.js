const express = require('express');
const os = require('os');

const app = express();
// Cloud providers typically set the PORT environment variable.
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  const currentTime = new Date().toLocaleString();
  const hostname = os.hostname();
  const platform = os.platform();
  
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Dynamic Lab Website</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9f9f9; color: #333; padding: 20px; }
        .container { max-width: 700px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        h1 { color: #007bff; border-bottom: 2px solid #eee; padding-bottom: 10px; }
        .dynamic-box { background-color: #eef7ff; padding: 15px; border-left: 5px solid #007bff; margin-top: 20px; border-radius: 4px; }
        ul { list-style-type: none; padding: 0; }
        li { margin-bottom: 10px; font-size: 1.1em; }
        strong { color: #0056b3; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Welcome to the Dynamic Lab Website! ☁️</h1>
        <p>This is a minimal Node.js Express application acting as a dynamic backend for testing deployments on AWS (e.g., Elastic Beanstalk, App Runner) and Azure (e.g., App Service).</p>
        
        <div class="dynamic-box">
          <h3>Server Generated Dynamics:</h3>
          <ul>
            <li><strong>Page Load Time:</strong> ${currentTime}</li>
            <li><strong>Host Node:</strong> ${hostname}</li>
            <li><strong>OS Platform:</strong> ${platform}</li>
            <li><strong>Node Variable (PORT):</strong> ${port}</li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `;
  res.send(html);
});

app.listen(port, () => {
  console.log(`Dynamic website is running and listening on port ${port}`);
});
