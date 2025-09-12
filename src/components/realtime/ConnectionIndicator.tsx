"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Users, Activity, Wifi, WifiOff } from "lucide-react";
import { useConnectionStatus } from "@/hooks/useWebSocket";

interface ConnectionIndicatorProps {
  className?: string;
}

export default function ConnectionIndicator({
  className = "",
}: ConnectionIndicatorProps) {
  const { 
    isConnected, 
    connectedClients, 
    connectionHistory, 
    serverLoad,
    requestsPerSecond,
    averageLatency 
  } = useConnectionStatus();
  
  const [pulseAnimation, setPulseAnimation] = useState(false);

  // Trigger pulse animation when connection status or client count changes
  useEffect(() => {
    setPulseAnimation(true);
    const timer = setTimeout(() => setPulseAnimation(false), 1000);
    return () => clearTimeout(timer);
  }, [isConnected, connectedClients]);

  // Generate user presence indicators based on connection history
  const generatePresenceIndicators = () => {
    const indicators = [];
    const maxIndicators = 10;
    
    for (let i = 0; i < maxIndicators; i++) {
      const isActive = isConnected && Math.random() > 0.3;
      const opacity = isActive ? 0.7 + Math.random() * 0.3 : 0.3;
      const height = isActive ? 4 + Math.random() * 4 : 2;
      
      indicators.push(
        <div
          key={i}
          className={`rounded-full transition-all duration-500 ${
            isActive ? "bg-green-500" : "bg-gray-300 dark:bg-gray-700"
          }`}
          style={{
            opacity,
            height: `${height}px`,
            width: '100%'
          }}
        />
      );
    }
    return indicators;
  };

  return (
    <Card className={`bg-background p-4 rounded-lg shadow-md ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isConnected ? (
            <Wifi className="h-6 w-6 text-green-500" />
          ) : (
            <WifiOff className="h-6 w-6 text-red-500" />
          )}
          <div>
            <h3 className="font-medium text-foreground">
              {isConnected ? "Connected" : "Disconnected"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {isConnected
                ? "Real-time data streaming active"
                : "Attempting to reconnect..."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <div className="flex items-center">
              <span className="font-medium text-lg">
                {connectedClients.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground ml-1">users</span>
            </div>
          </div>

          <Badge
            variant={isConnected ? "default" : "outline"}
            className={`${pulseAnimation && isConnected ? "animate-pulse" : ""}`}
          >
            <Activity className="h-3 w-3 mr-1" />
            {isConnected ? "Live" : "Offline"}
          </Badge>
        </div>

        <div className="flex -space-x-2 overflow-hidden">
          <TooltipProvider>
            {[...Array(5)].map((_, i) => (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <div
                    className={`inline-block h-8 w-8 rounded-full ring-2 ring-background ${
                      isConnected ? "" : "opacity-50"
                    }`}
                    style={{
                      backgroundColor: [
                        "#FF5733",
                        "#33FF57",
                        "#3357FF",
                        "#F033FF",
                        "#FF33A8",
                      ][i],
                    }}
                  >
                    <span className="sr-only">User {i + 1}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>User {i + 1}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground text-xs font-medium ring-2 ring-background">
              +{Math.max(0, connectedClients - 5)}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* Real-time metrics display */}
      {isConnected && (
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="font-medium">{serverLoad}%</div>
            <div className="text-muted-foreground">Server Load</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{requestsPerSecond}</div>
            <div className="text-muted-foreground">Requests/sec</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{averageLatency}ms</div>
            <div className="text-muted-foreground">Latency</div>
          </div>
        </div>
      )}

      {/* Connection indicators */}
      <div className="mt-4 grid grid-cols-10 gap-1">
        {generatePresenceIndicators()}
      </div>
    </Card>
  );
}