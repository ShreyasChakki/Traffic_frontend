/**
 * Connection Context - Manages WebSocket and HTTP connection state
 * Provides connection status and fallback mechanism to all components
 */

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import wsService from '../services/websocketService';
import { toast } from 'react-hot-toast';

const ConnectionContext = createContext();

export const ConnectionProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionType, setConnectionType] = useState('http'); // 'websocket', 'polling', 'http'
  const [lastUpdate, setLastUpdate] = useState(null);
  const [socketId, setSocketId] = useState(null);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  /**
   * Initialize WebSocket connection
   */
  const initializeConnection = useCallback(() => {
    // Only connect if user is authenticated
    const token = localStorage.getItem('accessToken');
    
    if (!token) {
      console.log('⚠️ No authentication token. Skipping WebSocket connection.');
      setConnectionType('http');
      return;
    }

    if (wsService.isEnabled()) {
      console.log('🔌 Initializing WebSocket connection...');
      wsService.connect();
    } else {
      console.log('⚠️ WebSocket disabled. Using HTTP only.');
      setConnectionType('http');
    }
  }, []);

  /**
   * Setup WebSocket event listeners
   */
  useEffect(() => {
    // Initialize connection on mount
    initializeConnection();

    // Listen for connection success
    const handleConnectionSuccess = (data) => {
      console.log('✅ Connection established:', data);
      setIsConnected(true);
      setConnectionType('websocket');
      setSocketId(data.socketId);
      setReconnectAttempts(0);
      setLastUpdate(new Date());
      
      toast.success('Real-time connection established', { 
        icon: '🔗',
        duration: 3000 
      });
    };

    // Listen for connection lost
    const handleConnectionLost = (data) => {
      console.log('❌ Connection lost:', data);
      setIsConnected(false);
      setSocketId(null);
      
      // Switch to polling mode
      setConnectionType('polling');
      
      toast.error('Real-time connection lost. Using fallback mode.', { 
        icon: '⚠️',
        duration: 4000 
      });
    };

    // Listen for connection failed
    const handleConnectionFailed = (data) => {
      console.log('🔴 Connection failed:', data);
      setIsConnected(false);
      setConnectionType('polling');
      setReconnectAttempts(data.attempts || 0);
      
      toast.error('WebSocket unavailable. Using HTTP polling.', { 
        icon: '🔄',
        duration: 4000 
      });
    };

    // Listen for reconnection
    const handleReconnected = (data) => {
      console.log('✅ Reconnected:', data);
      setIsConnected(true);
      setConnectionType('websocket');
      setReconnectAttempts(0);
      
      toast.success('Connection restored!', { 
        icon: '✅',
        duration: 3000 
      });
    };

    // Listen for errors
    const handleError = (error) => {
      console.error('🔴 Connection error:', error);
    };

    // Subscribe to events
    wsService.on('connection:success', handleConnectionSuccess);
    wsService.on('connection:lost', handleConnectionLost);
    wsService.on('connection:failed', handleConnectionFailed);
    wsService.on('connection:reconnected', handleReconnected);
    wsService.on('error', handleError);

    // Cleanup on unmount
    return () => {
      wsService.off('connection:success', handleConnectionSuccess);
      wsService.off('connection:lost', handleConnectionLost);
      wsService.off('connection:failed', handleConnectionFailed);
      wsService.off('connection:reconnected', handleReconnected);
      wsService.off('error', handleError);
      
      // Don't disconnect here - keep connection alive for app lifetime
      // wsService.disconnect();
    };
  }, [initializeConnection]);

  /**
   * Reconnect to WebSocket
   */
  const reconnect = useCallback(() => {
    console.log('🔄 Manual reconnection requested...');
    wsService.reconnect();
  }, []);

  /**
   * Update last update timestamp
   */
  const updateTimestamp = useCallback(() => {
    setLastUpdate(new Date());
  }, []);

  /**
   * Get time since last update
   */
  const getTimeSinceUpdate = useCallback(() => {
    if (!lastUpdate) return null;
    return Math.floor((new Date() - lastUpdate) / 1000);
  }, [lastUpdate]);

  const value = {
    // Connection state
    isConnected,
    connectionType,
    socketId,
    reconnectAttempts,
    
    // Timestamps
    lastUpdate,
    updateTimestamp,
    getTimeSinceUpdate,
    
    // WebSocket service
    wsService,
    
    // Actions
    reconnect,
    initializeConnection,
  };

  return (
    <ConnectionContext.Provider value={value}>
      {children}
    </ConnectionContext.Provider>
  );
};

/**
 * Hook to use connection context
 * @returns {Object} Connection context value
 */
export const useConnection = () => {
  const context = useContext(ConnectionContext);
  
  if (!context) {
    throw new Error('useConnection must be used within ConnectionProvider');
  }
  
  return context;
};

/**
 * Hook to subscribe to WebSocket events
 * @param {string} event - Event name
 * @param {Function} callback - Callback function
 * @param {Array} dependencies - Dependencies for useEffect
 */
export const useWebSocketEvent = (event, callback, dependencies = []) => {
  const { wsService, isConnected } = useConnection();

  useEffect(() => {
    if (isConnected && callback) {
      wsService.on(event, callback);
      
      return () => {
        wsService.off(event, callback);
      };
    }
  }, [event, callback, isConnected, wsService, ...dependencies]);
};

/**
 * Hook to emit WebSocket events
 * @returns {Function} Emit function
 */
export const useWebSocketEmit = () => {
  const { wsService, isConnected } = useConnection();

  return useCallback((event, data) => {
    if (isConnected) {
      wsService.emit(event, data);
      return true;
    } else {
      console.warn(`⚠️ Cannot emit ${event}: Not connected`);
      return false;
    }
  }, [wsService, isConnected]);
};

export default ConnectionContext;
