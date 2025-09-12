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

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  badge?: string;
  pulseColor: string;
}

export default function FeatureCardGrid() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [pulsing, setPulsing] = useState<{ [key: string]: boolean }>({});

  // Default feature cards data
  const features: FeatureCard[] = [
    {
      id: "sync",
      title: "Real-time Synchronization",
      description:
        "Keep all clients in sync with millisecond latency across global infrastructure.",
      icon: <Zap className="h-6 w-6" />,
      color: "text-yellow-500",
      badge: "Fast",
      pulseColor: "bg-yellow-500",
    },
    {
      id: "scale",
      title: "Infinite Scalability",
      description:
        "Handles millions of concurrent connections with automatic scaling capabilities.",
      icon: <Layers className="h-6 w-6" />,
      color: "text-blue-500",
      pulseColor: "bg-blue-500",
    },
    {
      id: "global",
      title: "Global Distribution",
      description:
        "Edge-optimized servers ensure low latency regardless of user location.",
      icon: <Globe className="h-6 w-6" />,
      color: "text-green-500",
      badge: "Worldwide",
      pulseColor: "bg-green-500",
    },
    {
      id: "secure",
      title: "Enterprise Security",
      description:
        "End-to-end encryption and comprehensive authentication systems built-in.",
      icon: <Shield className="h-6 w-6" />,
      color: "text-purple-500",
      pulseColor: "bg-purple-500",
    },
    {
      id: "latency",
      title: "Ultra-Low Latency",
      description:
        "Optimized protocols deliver updates in under 100ms across the globe.",
      icon: <Clock className="h-6 w-6" />,
      color: "text-red-500",
      pulseColor: "bg-red-500",
    },
    {
      id: "monitoring",
      title: "Live Monitoring",
      description:
        "Real-time analytics and monitoring dashboards to track system performance.",
      icon: <Activity className="h-6 w-6" />,
      color: "text-cyan-500",
      badge: "Analytics",
      pulseColor: "bg-cyan-500",
    },
  ];

  // Initialize pulsing state for each card
  useEffect(() => {
    const initialPulsingState: { [key: string]: boolean } = {};
    features.forEach((feature) => {
      initialPulsingState[feature.id] = false;
    });
    setPulsing(initialPulsingState);

    // Set up interval to randomly pulse different cards
    const pulseInterval = setInterval(() => {
      const randomFeature =
        features[Math.floor(Math.random() * features.length)];
      setPulsing((prev) => ({
        ...prev,
        [randomFeature.id]: true,
      }));

      // Turn off pulse after animation completes
      setTimeout(() => {
        setPulsing((prev) => ({
          ...prev,
          [randomFeature.id]: false,
        }));
      }, 2000);
    }, 3000);

    return () => clearInterval(pulseInterval);
  }, []);

  return (
    <section className="w-full py-12 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Powerful Features
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            Our platform provides everything you need for building real-time
            applications at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.id}
              className={`relative overflow-hidden transition-all duration-300 border ${activeCard === feature.id ? "border-primary shadow-lg scale-[1.02]" : "border-border"}`}
              onMouseEnter={() => setActiveCard(feature.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Pulsing indicator */}
              {pulsing[feature.id] && (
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
                    <Badge variant="outline" className="ml-auto">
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
                      >
                        Learn more
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>View detailed documentation</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
