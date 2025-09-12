"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowRight,
  Zap,
  Globe,
  Shield,
  Clock,
  Layers,
  Activity,
} from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  badge?: string;
  pulseColor: string;
  metric?: string;
}

export default function FeatureCardGrid() {
  const { isConnected, connectionStats, systemEvents } = useWebSocket();
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [pulsing, setPulsing] = useState<{ [key: string]: boolean }>({});

  // Feature cards with real-time data integration
  const features: FeatureCard[] = [
    {
      id: "sync",
      title: "Real-time Synchronization",
      description:
        "Keep all clients in sync with millisecond latency across global infrastructure.",
      icon: <Zap className="h-6 w-6" />,
      color: "text-yellow-500",
      badge: `${connectionStats.averageLatency}ms`,
      pulseColor: "bg-yellow-500",
      metric: "latency"
    },
    {
      id: "scale",
      title: "Infinite Scalability",
      description:
        "Handles millions of concurrent connections with automatic scaling capabilities.",
      icon: <Layers className="h-6 w-6" />,
      color: "text-blue-500",
      badge: `${connectionStats.connectedClients} users`,
      pulseColor: "bg-blue-500",
      metric: "connections"
    },
    {
      id: "global",
      title: "Global Distribution",
      description:
        "Edge-optimized servers ensure low latency regardless of user location.",
      icon: <Globe className="h-6 w-6" />,
      color: "text-green-500",
      badge: isConnected ? "Online" : "Offline",
      pulseColor: "bg-green-500",
      metric: "status"
    },
    {
      id: "secure",
      title: "Enterprise Security",
      description:
        "End-to-end encryption and comprehensive authentication systems built-in.",
      icon: <Shield className="h-6 w-6" />,
      color: "text-purple-500",
      badge: "Encrypted",
      pulseColor: "bg-purple-500",
    },
    {
      id: "latency",
      title: "Ultra-Low Latency",
      description:
        "Optimized protocols deliver updates in under 100ms across the globe.",
      icon: <Clock className="h-6 w-6" />,
      color: "text-red-500",
      badge: `${connectionStats.requestsPerSecond}/sec`,
      pulseColor: "bg-red-500",
      metric: "requests"
    },
    {
      id: "monitoring",
      title: "Live Monitoring",
      description:
        "Real-time analytics and monitoring dashboards to track system performance.",
      icon: <Activity className="h-6 w-6" />,
      color: "text-cyan-500",
      badge: `${connectionStats.serverLoad}% load`,
      pulseColor: "bg-cyan-500",
      metric: "load"
    },
  ];

  // Initialize pulsing state for each card
  useEffect(() => {
    const initialPulsingState: { [key: string]: boolean } = {};
    features.forEach((feature) => {
      initialPulsingState[feature.id] = false;
    });
    setPulsing(initialPulsingState);
  }, []);

  // Pulse cards based on real-time events and data changes
  useEffect(() => {
    if (!isConnected) return;

    // Pulse based on system events
    if (systemEvents.length > 0) {
      const latestEvent = systemEvents[0];
      let cardToPulse = null;

      // Map events to cards
      if (latestEvent.message.includes('connected') || latestEvent.message.includes('synchronized')) {
        cardToPulse = 'sync';
      } else if (latestEvent.message.includes('optimized') || latestEvent.message.includes('scaled')) {
        cardToPulse = 'scale';
      } else if (latestEvent.message.includes('updated') || latestEvent.message.includes('cache')) {
        cardToPulse = 'monitoring';
      }

      if (cardToPulse) {
        setPulsing(prev => ({ ...prev, [cardToPulse]: true }));
        setTimeout(() => {
          setPulsing(prev => ({ ...prev, [cardToPulse]: false }));
        }, 2000);
      }
    }
  }, [systemEvents, isConnected]);

  // Random pulse animation for demonstration
  useEffect(() => {
    if (!isConnected) return;

    const pulseInterval = setInterval(() => {
      const randomFeature = features[Math.floor(Math.random() * features.length)];
      setPulsing((prev) => ({
        ...prev,
        [randomFeature.id]: true,
      }));

      setTimeout(() => {
        setPulsing((prev) => ({
          ...prev,
          [randomFeature.id]: false,
        }));
      }, 2000);
    }, 4000);

    return () => clearInterval(pulseInterval);
  }, [isConnected]);

  const getBadgeVariant = (feature: FeatureCard) => {
    if (!isConnected && feature.metric) {
      return "outline";
    }
    
    switch (feature.metric) {
      case "status":
        return isConnected ? "default" : "destructive";
      case "latency":
        return connectionStats.averageLatency < 50 ? "default" : "secondary";
      case "load":
        return connectionStats.serverLoad < 70 ? "default" : "destructive";
      default:
        return "default";
    }
  };

  return (
    <section className="w-full py-12 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Powerful Features
            </h2>
            <Badge variant={isConnected ? "default" : "outline"} className="animate-pulse">
              {isConnected ? "Live" : "Demo"}
            </Badge>
          </div>
          <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            Our platform provides everything you need for building real-time
            applications at scale. {isConnected ? "All metrics are live!" : "Connect to see live data."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.id}
              className={`relative overflow-hidden transition-all duration-300 border ${
                activeCard === feature.id 
                  ? "border-primary shadow-lg scale-[1.02]" 
                  : "border-border"
              } ${!isConnected ? "opacity-75" : ""}`}
              onMouseEnter={() => setActiveCard(feature.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Pulsing indicator */}
              {pulsing[feature.id] && isConnected && (
                <span className="absolute inset-0 z-0 opacity-20">
                  <span
                    className={`absolute inset-0 ${feature.pulseColor} animate-ping rounded-full opacity-30`}
                  ></span>
                </span>
              )}

              <CardHeader>
                <div className="flex items-center space-x-2">
                  <div className={`p-2 rounded-full bg-muted ${feature.color}`}>
                    {feature.icon}
                  </div>
                  {feature.badge && (
                    <Badge variant={getBadgeVariant(feature)} className="ml-auto">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto group"
                        disabled={!isConnected && feature.metric}
                      >
                        {isConnected || !feature.metric ? "Learn more" : "Connect for live data"}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        {isConnected || !feature.metric 
                          ? "View detailed documentation" 
                          : "Real-time data available when connected"
                        }
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Real-time status indicator */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
            <div className={`h-2 w-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
            <span className="text-sm text-muted-foreground">
              {isConnected 
                ? `Live data • ${connectionStats.connectedClients} users • ${connectionStats.averageLatency}ms latency`
                : "Demo mode • Connect for live metrics"
              }
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}