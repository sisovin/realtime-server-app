export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: number;
}

export interface ConnectionStats {
  connectedClients: number;
  serverLoad: number;
  requestsPerSecond: number;
  averageLatency: number;
}

export interface MetricData {
  cpu: number;
  memory: number;
  requests: number;
  latency: number;
  timestamp: number;
}

export class RealtimeWebSocket {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();
  private connectionListeners: Set<(connected: boolean) => void> = new Set();
  private isConnected = false;

  constructor(private url: string = 'wss://echo.websocket.org') {
    this.connect();
  }

  private connect() {
    try {
      this.ws = new WebSocket(this.url);
      
      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.notifyConnectionListeners(true);
        
        // Send initial subscription message
        this.send({
          type: 'subscribe',
          data: { channels: ['metrics', 'connections', 'system'] },
          timestamp: Date.now()
        });
      };

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          this.handleMessage(message);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.isConnected = false;
        this.notifyConnectionListeners(false);
        this.attemptReconnect();
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.isConnected = false;
        this.notifyConnectionListeners(false);
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.attemptReconnect();
    }
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, delay);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  private handleMessage(message: WebSocketMessage) {
    const listeners = this.listeners.get(message.type);
    if (listeners) {
      listeners.forEach(listener => listener(message.data));
    }
  }

  private notifyConnectionListeners(connected: boolean) {
    this.connectionListeners.forEach(listener => listener(connected));
  }

  public send(message: WebSocketMessage) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  public subscribe(type: string, callback: (data: any) => void) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(callback);

    // Return unsubscribe function
    return () => {
      const listeners = this.listeners.get(type);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          this.listeners.delete(type);
        }
      }
    };
  }

  public onConnectionChange(callback: (connected: boolean) => void) {
    this.connectionListeners.add(callback);
    // Immediately call with current status
    callback(this.isConnected);

    // Return unsubscribe function
    return () => {
      this.connectionListeners.delete(callback);
    };
  }

  public getConnectionStatus(): boolean {
    return this.isConnected;
  }

  public disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
    this.listeners.clear();
    this.connectionListeners.clear();
  }

  // Simulate real-time data for demo purposes
  public startDataSimulation() {
    if (!this.isConnected) return;

    // Simulate connection stats updates
    const connectionStatsInterval = setInterval(() => {
      if (!this.isConnected) {
        clearInterval(connectionStatsInterval);
        return;
      }

      const stats: ConnectionStats = {
        connectedClients: Math.floor(Math.random() * 100) + 50,
        serverLoad: Math.floor(Math.random() * 40) + 30,
        requestsPerSecond: Math.floor(Math.random() * 200) + 100,
        averageLatency: Math.floor(Math.random() * 50) + 10
      };

      this.handleMessage({
        type: 'connection_stats',
        data: stats,
        timestamp: Date.now()
      });
    }, 3000);

    // Simulate metrics updates
    const metricsInterval = setInterval(() => {
      if (!this.isConnected) {
        clearInterval(metricsInterval);
        return;
      }

      const metrics: MetricData = {
        cpu: Math.floor(Math.random() * 40) + 20,
        memory: Math.random() * 4 + 2,
        requests: Math.floor(Math.random() * 200) + 100,
        latency: Math.floor(Math.random() * 50) + 10,
        timestamp: Date.now()
      };

      this.handleMessage({
        type: 'metrics',
        data: metrics,
        timestamp: Date.now()
      });
    }, 2000);

    // Simulate system events
    const eventsInterval = setInterval(() => {
      if (!this.isConnected) {
        clearInterval(eventsInterval);
        return;
      }

      const events = [
        'User connected',
        'Data synchronized',
        'Cache updated',
        'Backup completed',
        'System optimized'
      ];

      const event = {
        message: events[Math.floor(Math.random() * events.length)],
        severity: ['info', 'success', 'warning'][Math.floor(Math.random() * 3)],
        timestamp: Date.now()
      };

      this.handleMessage({
        type: 'system_event',
        data: event,
        timestamp: Date.now()
      });
    }, 5000);
  }
}

// Global WebSocket instance
let globalWebSocket: RealtimeWebSocket | null = null;

export function getWebSocketInstance(): RealtimeWebSocket {
  if (!globalWebSocket) {
    globalWebSocket = new RealtimeWebSocket();
    // Start data simulation for demo
    setTimeout(() => {
      globalWebSocket?.startDataSimulation();
    }, 1000);
  }
  return globalWebSocket;
}

export function disconnectWebSocket() {
  if (globalWebSocket) {
    globalWebSocket.disconnect();
    globalWebSocket = null;
  }
}