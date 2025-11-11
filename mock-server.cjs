/**
 * Mock Authentication Server
 * Quick testing server for frontend authentication
 * Run: node mock-server.js
 */

const http = require('http');
const PORT = 5000;

// Mock user database
const users = [];
const tokens = new Map();

// Helper to parse JSON body
const parseBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
};

// Generate mock JWT token
const generateToken = (userId) => {
  return `mock_token_${userId}_${Date.now()}`;
};

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
};

const server = http.createServer(async (req, res) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200, corsHeaders);
    res.end();
    return;
  }

  const url = req.url;
  const method = req.method;

  console.log(`${method} ${url}`);

  try {
    // Register endpoint
    if (url === '/api/auth/register' && method === 'POST') {
      const body = await parseBody(req);
      const { name, email, password, role } = body;

      // Check if user exists
      if (users.find(u => u.email === email)) {
        res.writeHead(400, corsHeaders);
        res.end(JSON.stringify({
          success: false,
          message: 'User already exists'
        }));
        return;
      }

      // Create user
      const user = {
        id: String(users.length + 1),
        name,
        email,
        role: role || 'operator',
      };
      users.push({ ...user, password });

      // Generate tokens
      const accessToken = generateToken(user.id);
      const refreshToken = generateToken(user.id + '_refresh');
      tokens.set(refreshToken, user.id);

      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        data: {
          user,
          accessToken,
          refreshToken,
        }
      }));
      return;
    }

    // Login endpoint
    if (url === '/api/auth/login' && method === 'POST') {
      const body = await parseBody(req);
      const { email, password } = body;

      // Find user
      const userWithPassword = users.find(u => u.email === email);
      if (!userWithPassword || userWithPassword.password !== password) {
        res.writeHead(401, corsHeaders);
        res.end(JSON.stringify({
          success: false,
          message: 'Invalid credentials'
        }));
        return;
      }

      // Remove password from response
      const { password: _, ...user } = userWithPassword;

      // Generate tokens
      const accessToken = generateToken(user.id);
      const refreshToken = generateToken(user.id + '_refresh');
      tokens.set(refreshToken, user.id);

      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        data: {
          user,
          accessToken,
          refreshToken,
        }
      }));
      return;
    }

    // Refresh token endpoint
    if (url === '/api/auth/refresh' && method === 'POST') {
      const body = await parseBody(req);
      const { refreshToken } = body;

      if (!tokens.has(refreshToken)) {
        res.writeHead(401, corsHeaders);
        res.end(JSON.stringify({
          success: false,
          message: 'Invalid refresh token'
        }));
        return;
      }

      const userId = tokens.get(refreshToken);
      const newAccessToken = generateToken(userId);

      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        data: {
          accessToken: newAccessToken,
        }
      }));
      return;
    }

    // Logout endpoint
    if (url === '/api/auth/logout' && method === 'POST') {
      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        message: 'Logged out successfully'
      }));
      return;
    }

    // Forgot password endpoint
    if (url === '/api/auth/forgot-password' && method === 'POST') {
      const body = await parseBody(req);
      const { email } = body;

      const user = users.find(u => u.email === email);
      if (!user) {
        res.writeHead(404, corsHeaders);
        res.end(JSON.stringify({
          success: false,
          message: 'User not found'
        }));
        return;
      }

      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        message: 'Password reset email sent (mock)'
      }));
      return;
    }

    // Reset password endpoint
    if (url === '/api/auth/reset-password' && method === 'POST') {
      const body = await parseBody(req);
      const { token, newPassword } = body;

      // Mock: accept any token
      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        success: true,
        message: 'Password reset successfully (mock)'
      }));
      return;
    }

    // Root endpoint
    if (url === '/api' || url === '/') {
      res.writeHead(200, corsHeaders);
      res.end(JSON.stringify({
        message: 'Mock Authentication Server',
        version: '1.0.0',
        endpoints: [
          'POST /api/auth/register',
          'POST /api/auth/login',
          'POST /api/auth/logout',
          'POST /api/auth/refresh',
          'POST /api/auth/forgot-password',
          'POST /api/auth/reset-password',
        ]
      }));
      return;
    }

    // 404 Not Found
    res.writeHead(404, corsHeaders);
    res.end(JSON.stringify({
      success: false,
      message: 'Endpoint not found'
    }));

  } catch (error) {
    console.error('Server error:', error);
    res.writeHead(500, corsHeaders);
    res.end(JSON.stringify({
      success: false,
      message: 'Internal server error'
    }));
  }
});

server.listen(PORT, () => {
  console.log('🚀 Mock Authentication Server Started');
  console.log(`📡 Server running at: http://localhost:${PORT}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
  console.log('\n📋 Available Endpoints:');
  console.log('   POST /api/auth/register');
  console.log('   POST /api/auth/login');
  console.log('   POST /api/auth/logout');
  console.log('   POST /api/auth/refresh');
  console.log('   POST /api/auth/forgot-password');
  console.log('   POST /api/auth/reset-password');
  console.log('\n✅ Ready to accept requests!');
  console.log('⚠️  This is a MOCK server for testing only\n');
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use!`);
    console.error('   Try closing other applications or change the PORT in this file.');
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});
