'use client';

import { Button } from '@/components/ui/button';
import { getOptimizedRoute } from '@/lib/actions';
import { Bot, Loader2, Map, MapPin, Route, Trash2 } from 'lucide-react';
import React, { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import type { AiPoweredRouteOptimizationOutput } from '@/ai/flows/ai-powered-route-optimization';
import Link from 'next/link';

export function RouteOptimizer() {
  const [isPending, startTransition] = useTransition();
  const [routeData, setRouteData] = useState<AiPoweredRouteOptimizationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRoute = () => {
    startTransition(async () => {
      setError(null);
      setRouteData(null);
      const result = await getOptimizedRoute();
      if (result.success) {
        setRouteData(result.data!);
      } else {
        setError(result.error!);
      }
    });
  };

  const getGoogleMapsUrl = () => {
    if (!routeData || routeData.optimizedRoute.length === 0) return '#';
    const origin = '9.9252,78.1198'; // Current location
    const destination = `${routeData.optimizedRoute[routeData.optimizedRoute.length - 1].latitude},${routeData.optimizedRoute[routeData.optimizedRoute.length - 1].longitude}`;
    const waypoints = routeData.optimizedRoute
      .slice(0, -1)
      .map(stop => `${stop.latitude},${stop.longitude}`)
      .join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Today's Route</CardTitle>
        <CardDescription>
          Click the button to get your optimized route based on current assignments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGenerateRoute} disabled={isPending} size="lg">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          Generate Optimized Route
        </Button>

        {isPending && (
            <div className="mt-6 flex items-center justify-center text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <p>AI is crunching the numbers... Please wait.</p>
            </div>
        )}
        
        {error && (
          <Alert variant="destructive" className="mt-6">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {routeData && (
          <div className="mt-6 space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><Route className='text-primary'/> Optimized Route Summary</CardTitle>
                    <CardDescription>{routeData.optimizationSummary}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-3">
                    <div className="flex flex-col rounded-lg border p-4">
                        <dt className="text-sm font-medium text-muted-foreground">Total Stops</dt>
                        <dd className="text-2xl font-bold">{routeData.optimizedRoute.length}</dd>
                    </div>
                    <div className="flex flex-col rounded-lg border p-4">
                        <dt className="text-sm font-medium text-muted-foreground">Est. Distance</dt>
                        <dd className="text-2xl font-bold">{routeData.estimatedTotalDistanceKm.toFixed(1)} km</dd>
                    </div>
                    <div className="flex flex-col rounded-lg border p-4">
                        <dt className="text-sm font-medium text-muted-foreground">Est. Time</dt>
                        <dd className="text-2xl font-bold">{routeData.estimatedTotalTravelTimeMinutes} mins</dd>
                    </div>
                </CardContent>
                <CardFooter>
                    <Link href={getGoogleMapsUrl()} target="_blank" rel="noopener noreferrer" className='w-full'>
                        <Button className='w-full' size="lg" disabled={routeData.optimizedRoute.length === 0}>
                            <Map className='mr-2 h-4 w-4' /> Start Navigation in Google Maps
                        </Button>
                    </Link>
                </CardFooter>
            </Card>

            <ol className="relative border-s border-border">
                {routeData.optimizedRoute.map((stop, index) => (
                    <li key={stop.id} className="mb-6 ms-6">
                    <span className="absolute -start-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background">
                        {index + 1}
                    </span>
                    <div className="ml-2">
                        <h3 className="flex items-center text-lg font-semibold">
                            {stop.type === 'bin' ? <Trash2 className="mr-2 h-4 w-4" /> : <MapPin className="mr-2 h-4 w-4" />}
                            {stop.name || stop.description}
                        </h3>
                        <p className="text-sm text-muted-foreground">{stop.type === 'bin' ? 'Smart Bin' : 'Complaint Location'}</p>
                    </div>
                    </li>
                ))}
            </ol>
             {routeData.optimizedRoute.length === 0 && (
                <Alert>
                    <AlertTitle>No Route Generated</AlertTitle>
                    <AlertDescription>There are no high-priority tasks or bins requiring collection at the moment.</AlertDescription>
                </Alert>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
