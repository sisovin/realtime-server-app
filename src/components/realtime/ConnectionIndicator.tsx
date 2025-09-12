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

interface ConnectionIndicatorProps {
  className?: string;
  initialCount?: number;
  isConnected?: boolean;
}

export default function ConnectionIndicator({
  className = "",
  initialCount = 42,
  isConnected = true,
}: ConnectionIndicatorProps) {
  const [connectedClients, setConnectedClients] = useState(initialCount);
  const [connectionStatus, setConnectionStatus] = useState(isConnected);
  const [pulseAnimation, setPulseAnimation] = useState(false);

  // Simulate fetching connected clients data
  useEffect(() => {
    if (!connectionStatus) return;

    // Simulate periodic updates to the connected clients count
    const interval = setInterval(() => {
      // Random fluctuation in the number of connected clients
      const fluctuation = Math.floor(Math.random() * 5) - 2; // -2 to +2
      setConnectedClients((prev) => Math.max(1, prev + fluctuation));
      setPulseAnimation(true);

      // Reset pulse animation after it completes
      setTimeout(() => setPulseAnimation(false), 1000);
    }, 3000);

    return () => clearInterval(interval);
  }, [connectionStatus]);

  // Simulate occasional connection status changes
  useEffect(() => {
    const interval = setInterval(() => {
      // 5% chance of connection status change
      if (Math.random() < 0.05) {
        setConnectionStatus((prev) => !prev);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className={`bg-background p-4 rounded-lg shadow-md ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {connectionStatus ? (
            <Wifi className="h-6 w-6 text-green-500" />
          ) : (
            <WifiOff className="h-6 w-6 text-red-500" />
          )}
          <div>
            <h3 className="font-medium text-foreground">
              {connectionStatus ? "Connected" : "Disconnected"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {connectionStatus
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
            variant={connectionStatus ? "default" : "outline"}
            className={`${pulseAnimation && connectionStatus ? "animate-pulse" : ""}`}
          >
            <Activity className="h-3 w-3 mr-1" />
            {connectionStatus ? "Live" : "Offline"}
          </Badge>
        </div>

        <div className="flex -space-x-2 overflow-hidden">
          <TooltipProvider>
            {[...Array(5)].map((_, i) => (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <div
                    className={`inline-block h-8 w-8 rounded-full ring-2 ring-background ${connectionStatus ? "" : "opacity-50"}`}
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
              +{connectedClients - 5}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* Connection indicators */}
      <div className="mt-4 grid grid-cols-10 gap-1">
        {[...Array(10)].map((_, i) => {
          // Randomly determine if this indicator is active based on connection status
          const isActive = connectionStatus && Math.random() > 0.3;
          return (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${isActive ? "bg-green-500" : "bg-gray-300 dark:bg-gray-700"}`}
              style={{
                opacity: isActive ? 0.7 + Math.random() * 0.3 : 0.3,
                height: isActive ? `${4 + Math.random() * 4}px` : "2px",
              }}
            />
          );
        })}
      </div>
    </Card>
  );
}
