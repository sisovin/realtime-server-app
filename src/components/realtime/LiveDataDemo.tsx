"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  BarChart3,
  RefreshCw,
} from "lucide-react";

interface DataPoint {
  timestamp: string;
  value: number;
  change: number;
}

interface DataStream {
  id: string;
  name: string;
  unit: string;
  color: string;
  data: DataPoint[];
  currentValue: number;
}

const LiveDataDemo = () => {
  const [dataStreams, setDataStreams] = useState<DataStream[]>([
    {
      id: "cpu",
      name: "CPU Usage",
      unit: "%",
      color: "bg-blue-500",
      data: Array(10)
        .fill(0)
        .map((_, i) => ({
          timestamp: new Date(Date.now() - i * 60000).toISOString(),
          value: Math.floor(Math.random() * 40) + 20,
          change: Math.random() * 10 - 5,
        })),
      currentValue: 45,
    },
    {
      id: "memory",
      name: "Memory Usage",
      unit: "GB",
      color: "bg-green-500",
      data: Array(10)
        .fill(0)
        .map((_, i) => ({
          timestamp: new Date(Date.now() - i * 60000).toISOString(),
          value: Math.floor(Math.random() * 4) + 2,
          change: Math.random() * 2 - 1,
        })),
      currentValue: 4.2,
    },
    {
      id: "requests",
      name: "Requests/sec",
      unit: "",
      color: "bg-purple-500",
      data: Array(10)
        .fill(0)
        .map((_, i) => ({
          timestamp: new Date(Date.now() - i * 60000).toISOString(),
          value: Math.floor(Math.random() * 200) + 100,
          change: Math.random() * 50 - 25,
        })),
      currentValue: 156,
    },
    {
      id: "latency",
      name: "Latency",
      unit: "ms",
      color: "bg-amber-500",
      data: Array(10)
        .fill(0)
        .map((_, i) => ({
          timestamp: new Date(Date.now() - i * 60000).toISOString(),
          value: Math.floor(Math.random() * 50) + 10,
          change: Math.random() * 15 - 7.5,
        })),
      currentValue: 28,
    },
  ]);

  const [activeTab, setActiveTab] = useState("cpu");
  const [isUpdating, setIsUpdating] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "connected" | "connecting" | "disconnected"
  >("connected");

  // Simulate data updates
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setIsUpdating(true);

      setTimeout(() => {
        setDataStreams((prevStreams) => {
          return prevStreams.map((stream) => {
            // Generate a new data point
            const newValue = Math.max(
              0,
              stream.currentValue + (Math.random() * 20 - 10),
            );
            const change = newValue - stream.currentValue;

            const newDataPoint = {
              timestamp: new Date().toISOString(),
              value: newValue,
              change: change,
            };

            // Keep only the last 10 data points
            const newData = [newDataPoint, ...stream.data.slice(0, 9)];

            return {
              ...stream,
              data: newData,
              currentValue: newValue,
            };
          });
        });

        setIsUpdating(false);
      }, 500);
    }, 3000);

    // Simulate occasional connection status changes
    const connectionInterval = setInterval(() => {
      const statuses: Array<"connected" | "connecting" | "disconnected"> = [
        "connected",
        "connecting",
        "connected",
        "connected",
      ];
      const randomStatus =
        statuses[Math.floor(Math.random() * statuses.length)];

      if (randomStatus !== "connected") {
        setConnectionStatus(randomStatus);

        // If not connected, reconnect after a short delay
        setTimeout(() => {
          setConnectionStatus("connected");
        }, 2000);
      }
    }, 15000);

    return () => {
      clearInterval(updateInterval);
      clearInterval(connectionInterval);
    };
  }, []);

  const activeStream =
    dataStreams.find((stream) => stream.id === activeTab) || dataStreams[0];

  return (
    <div className="w-full max-w-5xl mx-auto p-4 bg-background rounded-xl border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold">Live Data Stream</h2>
          <Badge
            variant={connectionStatus === "connected" ? "default" : "outline"}
            className={`${
              connectionStatus === "connected"
                ? "bg-green-500"
                : connectionStatus === "connecting"
                  ? "bg-amber-500"
                  : "bg-red-500"
            } 
                        text-white animate-pulse`}
          >
            {connectionStatus === "connected"
              ? "Connected"
              : connectionStatus === "connecting"
                ? "Connecting..."
                : "Disconnected"}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <RefreshCw
            className={`h-4 w-4 ${isUpdating ? "animate-spin" : ""}`}
          />
          <span className="text-xs text-muted-foreground">
            {isUpdating ? "Updating..." : "Last update: Just now"}
          </span>
        </div>
      </div>

      <Tabs
        defaultValue="cpu"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-4">
          {dataStreams.map((stream) => (
            <TabsTrigger key={stream.id} value={stream.id} className="text-sm">
              {stream.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {dataStreams.map((stream) => (
          <TabsContent key={stream.id} value={stream.id} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {stream.id === "cpu" && (
                        <Activity className="h-5 w-5 text-blue-500" />
                      )}
                      {stream.id === "memory" && (
                        <BarChart3 className="h-5 w-5 text-green-500" />
                      )}
                      {stream.id === "requests" && (
                        <ArrowUpRight className="h-5 w-5 text-purple-500" />
                      )}
                      {stream.id === "latency" && (
                        <ArrowDownRight className="h-5 w-5 text-amber-500" />
                      )}
                      Current {stream.name}
                    </div>
                    <span
                      className={`text-xl font-bold ${stream.data[0]?.change > 0 ? "text-green-500" : "text-red-500"}`}
                    >
                      {stream.currentValue.toFixed(
                        stream.id === "memory" ? 1 : 0,
                      )}
                      {stream.unit}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-8 flex items-center">
                    <Progress
                      value={
                        stream.id === "cpu" || stream.id === "memory"
                          ? stream.currentValue
                          : stream.id === "requests"
                            ? stream.currentValue / 3
                            : stream.currentValue / 1.5
                      }
                      className="h-2"
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>
                      Min:{" "}
                      {Math.min(...stream.data.map((d) => d.value)).toFixed(
                        stream.id === "memory" ? 1 : 0,
                      )}
                      {stream.unit}
                    </span>
                    <span>
                      Max:{" "}
                      {Math.max(...stream.data.map((d) => d.value)).toFixed(
                        stream.id === "memory" ? 1 : 0,
                      )}
                      {stream.unit}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Historical Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stream.data.slice(0, 5).map((point, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {new Date(point.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>
                            {point.value.toFixed(
                              stream.id === "memory" ? 1 : 0,
                            )}
                            {stream.unit}
                          </span>
                          <span
                            className={`text-xs ${point.change >= 0 ? "text-green-500" : "text-red-500"}`}
                          >
                            {point.change >= 0 ? "+" : ""}
                            {point.change.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-40 flex items-end justify-between gap-1">
                  {stream.data
                    .slice(0, 10)
                    .reverse()
                    .map((point, index) => {
                      const maxValue =
                        Math.max(...stream.data.map((d) => d.value)) * 1.2;
                      const height = (point.value / maxValue) * 100;

                      return (
                        <div
                          key={index}
                          className="relative h-full flex-1 flex flex-col justify-end group"
                        >
                          <div
                            className={`${stream.color} rounded-t-sm transition-all duration-500 ease-in-out group-hover:opacity-80`}
                            style={{ height: `${height}%` }}
                          ></div>
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-background border rounded p-1 z-10">
                            {point.value.toFixed(
                              stream.id === "memory" ? 1 : 0,
                            )}
                            {stream.unit}
                          </div>
                        </div>
                      );
                    })}
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  {stream.data
                    .slice(0, 10)
                    .reverse()
                    .map((point, index) => {
                      if (index % 2 === 0 || index === 9) {
                        return (
                          <span key={index}>
                            {new Date(point.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        );
                      }
                      return <span key={index}></span>;
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default LiveDataDemo;
