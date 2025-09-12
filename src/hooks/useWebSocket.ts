"use client";

import { useState, useEffect, useCallback } from 'react';
import { getWebSocketInstance, ConnectionStats, MetricData } from '@/lib/websocket';

export function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStats, setConnectionStats] = useState<ConnectionStats>({
    connectedClients: 0,
    serverLoad: 0,
    requestsPerSecond: 0,
    averageLatency: 0
  });
  const [metrics, setMetrics] = useState<MetricData>({
    cpu: 0,
    memory: 0,
    requests: 0,
    latency: 0,
    timestamp: Date.now()
  });
  const [systemEvents, setSystemEvents] = useState<Array<{
    message: string;
    severity: string;
    timestamp: number;
  }>>([]);

  useEffect(() => {
    const ws = getWebSocketInstance();

    // Subscribe to connection status changes
    const unsubscribeConnection = ws.onConnectionChange((connected) => {
      setIsConnected(connected);
    });

    // Subscribe to connection stats
    const unsubscribeStats = ws.subscribe('connection_stats', (data: ConnectionStats) => {
      setConnectionStats(data);
    });

    // Subscribe to metrics
    const unsubscribeMetrics = ws.subscribe('metrics', (data: MetricData) => {
      setMetrics(data);
    });

    // Subscribe to system events
    const unsubscribeEvents = ws.subscribe('system_event', (data: any) => {
      setSystemEvents(prev => [data, ...prev.slice(0, 9)]); // Keep last 10 events
    });

    return () => {
      unsubscribeConnection();
      unsubscribeStats();
      unsubscribeMetrics();
      unsubscribeEvents();
    };
  }, []);

  const sendMessage = useCallback((type: string, data: any) => {
    const ws = getWebSocketInstance();
    ws.send({
      type,
      data,
      timestamp: Date.now()
    });
  }, []);

  return {
    isConnected,
    connectionStats,
    metrics,
    systemEvents,
    sendMessage
  };
}

export function useRealtimeMetrics() {
  const [metricsHistory, setMetricsHistory] = useState<MetricData[]>([]);
  const { metrics, isConnected } = useWebSocket();

  useEffect(() => {
    if (metrics.timestamp > 0) {
      setMetricsHistory(prev => {
        const newHistory = [metrics, ...prev.slice(0, 19)]; // Keep last 20 data points
        return newHistory;
      });
    }
  }, [metrics]);

  return {
    currentMetrics: metrics,
    metricsHistory,
    isConnected
  };
}

export function useConnectionStatus() {
  const { isConnected, connectionStats } = useWebSocket();
  const [connectionHistory, setConnectionHistory] = useState<number[]>([]);

  useEffect(() => {
    if (connectionStats.connectedClients > 0) {
      setConnectionHistory(prev => {
        const newHistory = [connectionStats.connectedClients, ...prev.slice(0, 9)];
        return newHistory;
      });
    }
  }, [connectionStats.connectedClients]);

  return {
    isConnected,
    connectedClients: connectionStats.connectedClients,
    connectionHistory,
    serverLoad: connectionStats.serverLoad,
    requestsPerSecond: connectionStats.requestsPerSecond,
    averageLatency: connectionStats.averageLatency
  };
}