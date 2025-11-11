/**
 * WebSocket Service - Persistent connection management
 * Handles real-time communication with backend using Socket.IO
 */

import { io } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:5000';
const ENABLE_WS = import.meta.env.VITE_ENABLE_WEBSOCKET !== 'false';
const RECONNECT_ATTEMPTS = parseInt(import.meta.env.VITE_WS_RECONNECT_ATTEMPTS) || 5;
const RECONNECT_DELAY = parseInt(import.meta.env.VITE_WS_RECONNECT_DELAY) || 1000;

class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = RECONNECT_ATTEMPTS;
    this.isConnected = false;
    this.reconnectDelay = RECONNECT_DELAY;
  }

  /**
   * Connect to WebSocket server
   */
  connect() {
    if (!ENABLE_WS) {
      console.log('⚠️ WebSocket disabled in environment');
      return;
    }

    if (this.socket?.connected) {
      console.log('✅ WebSocket already connected');
      return;
    }

    const token = localStorage.getItem('accessToken');
    
    if (!token) {
      console.warn('⚠️ No access token found. WebSocket connection requires authentication.');
      return;
    }

    console.log('🔌 Connecting to WebSocket server...');
    
    this.socket = io(WS_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: this.reconnectDelay,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
      timeout: 10000,
    });

    this.setupEventHandlers();
  }

  /**
   * Setup WebSocket event handlers
   */
  setupEventHandlers() {
    if (!this.socket) return;

    // Connection successful
    this.socket.on('connect', () => {
      console.log('✅ WebSocket connected successfully');
      console.log('📡 Socket ID:', this.socket.id);
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.emit('connection:success', { socketId: this.socket.id });
    });

    // Connection lost
    this.socket.on('disconnect', (reason) => {
      console.log('❌ WebSocket disconnected:', reason);
      this.isConnected = false;
      this.emit('connection:lost', { reason });

      // Auto-reconnect for certain reasons
      if (reason === 'io server disconnect') {
        // Server disconnected, manually reconnect
        this.socket.connect();
      }
    });

    // Connection error
    this.socket.on('connect_error', (error) => {
      console.error('🔴 WebSocket connection error:', error.message);
      this.reconnectAttempts++;
      
      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('❌ Max reconnection attempts reached. Switching to fallback mode.');
        this.emit('connection:failed', { 
          error: error.message,
          attempts: this.reconnectAttempts 
        });
      } else {
        console.log(`🔄 Reconnection attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
      }
    });

    // Reconnection attempt
    this.socket.on('reconnect_attempt', (attemptNumber) => {
      console.log(`🔄 Reconnecting... Attempt ${attemptNumber}`);
    });

    // Reconnection successful
    this.socket.on('reconnect', (attemptNumber) => {
      console.log(`✅ Reconnected after ${attemptNumber} attempts`);
      this.reconnectAttempts = 0;
      this.emit('connection:reconnected', { attemptNumber });
    });

    // Reconnection failed
    this.socket.on('reconnect_failed', () => {
      console.error('❌ Reconnection failed');
      this.emit('connection:failed', { reason: 'reconnect_failed' });
    });

    // General error
    this.socket.on('error', (error) => {
      console.error('🔴 WebSocket error:', error);
      this.emit('error', error);
    });

    // Ping/Pong for connection health
    this.socket.on('ping', () => {
      console.log('🏓 Ping received');
    });

    this.socket.on('pong', (latency) => {
      console.log(`🏓 Pong - Latency: ${latency}ms`);
    });
  }

  /**
   * Subscribe to an event
   * @param {string} event - Event name
   * @param {Function} callback - Callback function
   */
  on(event, callback) {
    if (!callback || typeof callback !== 'function') {
      console.error('Invalid callback for event:', event);
      return;
    }

    // Store in local listeners map
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);

    // Also listen on socket if connected
    if (this.socket) {
      this.socket.on(event, callback);
    }

    console.log(`👂 Listening to event: ${event}`);
  }

  /**
   * Unsubscribe from an event
   * @param {string} event - Event name
   * @param {Function} callback - Callback function to remove
   */
  off(event, callback) {
    // Remove from local listeners
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
      
      // Clean up if no more listeners
      if (callbacks.length === 0) {
        this.listeners.delete(event);
      }
    }

    // Remove from socket
    if (this.socket) {
      this.socket.off(event, callback);
    }

    console.log(`🔇 Stopped listening to event: ${event}`);
  }

  /**
   * Emit an event to the server
   * @param {string} event - Event name
   * @param {*} data - Data to send
   */
  emit(event, data) {
    // Emit to local listeners first
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(cb => {
        try {
          cb(data);
        } catch (error) {
          console.error(`Error in local listener for ${event}:`, error);
        }
      });
    }

    // Emit to server if connected
    if (this.socket?.connected) {
      this.socket.emit(event, data);
      console.log(`📤 Emitted event: ${event}`, data);
    } else {
      console.warn(`⚠️ Cannot emit ${event}: WebSocket not connected`);
    }
  }

  /**
   * Emit an event and wait for acknowledgment
   * @param {string} event - Event name
   * @param {*} data - Data to send
   * @returns {Promise} Promise that resolves with server response
   */
  emitWithAck(event, data) {
    return new Promise((resolve, reject) => {
      if (!this.socket?.connected) {
        reject(new Error('WebSocket not connected'));
        return;
      }

      this.socket.emit(event, data, (response) => {
        if (response.success) {
          resolve(response);
        } else {
          reject(new Error(response.message || 'Server error'));
        }
      });

      // Timeout after 10 seconds
      setTimeout(() => {
        reject(new Error('Request timeout'));
      }, 10000);
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect() {
    if (this.socket) {
      console.log('🔌 Disconnecting WebSocket...');
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      this.listeners.clear();
    }
  }

  /**
   * Get connection status
   * @returns {boolean} Connection status
   */
  getConnectionStatus() {
    return this.isConnected && this.socket?.connected;
  }

  /**
   * Get socket ID
   * @returns {string|null} Socket ID or null if not connected
   */
  getSocketId() {
    return this.socket?.id || null;
  }

  /**
   * Manually reconnect
   */
  reconnect() {
    if (this.socket) {
      console.log('🔄 Manual reconnection initiated...');
      this.socket.connect();
    } else {
      this.connect();
    }
  }

  /**
   * Check if WebSocket is enabled
   * @returns {boolean} Whether WebSocket is enabled
   */
  isEnabled() {
    return ENABLE_WS;
  }
}

// Singleton instance
export const wsService = new WebSocketService();

// Auto-connect on module load (will check for token first)
if (typeof window !== 'undefined') {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      // Don't auto-connect here, let ConnectionContext handle it
    });
  }
}

export default wsService;
