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
import { useRealtimeMetrics } from "@/hooks/useWebSocket";

interface DataPoint {
  timestamp: number;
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
  const { currentMetrics, metricsHistory, isConnected } = useRealtimeMetrics();
  const [activeTab, setActiveTab] = useState("cpu");
  const [isUpdating, setIsUpdating] = useState(false);

  // Convert real-time metrics to data streams format
  const [dataStreams, setDataStreams] = useState<DataStream[]>([
    {
      id: "cpu",
      name: "CPU Usage",
      unit: "%",
      color: "bg-blue-500",
      data: [],
      currentValue: 0,
    },
    {
      id: "memory",
      name: "Memory Usage",
      unit: "GB",
      color: "bg-green-500",
      data: [],
      currentValue: 0,
    },
    {
      id: "requests",
      name: "Requests/sec",
      unit: "",
      color: "bg-purple-500",
      data: [],
      currentValue: 0,
    },
    {
      id: "latency",
      name: "Latency",
      unit: "ms",
      color: "bg-amber-500",
      data: [],
      currentValue: 0,
    },
  ]);

  // Update data streams when new metrics arrive
  useEffect(() => {
    if (currentMetrics.timestamp > 0) {
      setIsUpdating(true);
      
      setTimeout(() => {
        setDataStreams(prevStreams => {
          return prevStreams.map(stream => {
            let newValue = 0;
            let previousValue = stream.currentValue;

            // Map current metrics to stream values
            switch (stream.id) {
              case "cpu":
                newValue = currentMetrics.cpu;
                break;
              case "memory":
                newValue = currentMetrics.memory;
                break;
              case "requests":
                newValue = currentMetrics.requests;
                break;
              case "latency":
                newValue = currentMetrics.latency;
                break;
            }

            const change = newValue - previousValue;
            const newDataPoint: DataPoint = {
              timestamp: currentMetrics.timestamp,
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
      }, 300);
    }
  }, [currentMetrics]);

  const activeStream = dataStreams.find((stream) => stream.id === activeTab) || dataStreams[0];

  const getConnectionStatus = () => {
    if (isConnected) return "connected";
    return "disconnected";
  };

  const getConnectionBadgeColor = () => {
    if (isConnected) return "bg-green-500";
    return "bg-red-500";
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 bg-background rounded-xl border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold">Live Data Stream</h2>
          <Badge
            variant={isConnected ? "default" : "outline"}
            className={`${getConnectionBadgeColor()} text-white ${isConnected ? "animate-pulse" : ""}`}
          >
            {isConnected ? "Connected" : "Disconnected"}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <RefreshCw
            className={`h-4 w-4 ${isUpdating ? "animate-spin" : ""}`}
          />
          <span className="text-xs text-muted-foreground">
            {isUpdating ? "Updating..." : isConnected ? "Live updates" : "Offline"}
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
                      className={`text-xl font-bold ${
                        stream.data[0]?.change > 0 ? "text-green-500" : 
                        stream.data[0]?.change < 0 ? "text-red-500" : "text-foreground"
                      }`}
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
                            ? Math.min(stream.currentValue / 3, 100)
                            : Math.min(stream.currentValue / 1.5, 100)
                      }
                      className="h-2"
                    />
                  </div>
                  {stream.data.length > 0 && (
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
                  )}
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
                            second: "2-digit",
                          })}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>
                            {point.value.toFixed(
                              stream.id === "memory" ? 1 : 0,
                            )}
                            {stream.unit}
                          </span>
                          {point.change !== 0 && (
                            <span
                              className={`text-xs ${
                                point.change >= 0 ? "text-green-500" : "text-red-500"
                              }`}
                            >
                              {point.change >= 0 ? "+" : ""}
                              {point.change.toFixed(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    {stream.data.length === 0 && (
                      <div className="text-center text-muted-foreground text-sm py-4">
                        {isConnected ? "Waiting for data..." : "No connection"}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Real-time Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-40 flex items-end justify-between gap-1">
                  {stream.data.length > 0 ? (
                    stream.data
                      .slice(0, 10)
                      .reverse()
                      .map((point, index) => {
                        const maxValue =
                          Math.max(...stream.data.map((d) => d.value)) * 1.2 || 1;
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
                      })
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      {isConnected ? "Loading data..." : "Connect to view data"}
                    </div>
                  )}
                </div>
                {stream.data.length > 0 && (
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
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default LiveDataDemo;