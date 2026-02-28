'use server';

import { aiPoweredRouteOptimization } from '@/ai/flows/ai-powered-route-optimization';
import { tasks, smartBins } from '@/lib/data';

export async function getOptimizedRoute() {
  try {
    const input = {
      currentLocation: { latitude: 9.9252, longitude: 78.1198 }, // Madurai
      assignedTasks: tasks
        .filter((t) => t.status !== 'Completed')
        .map((t) => ({
          id: t.id,
          description: t.title,
          latitude: t.coords.lat,
          longitude: t.coords.lng,
          priority: t.priority,
        })),
      smartBins: smartBins
        .filter((b) => b.fillPercentage >= 80)
        .map((b) => ({
          id: b.id,
          name: b.location,
          latitude: b.coords.lat,
          longitude: b.coords.lng,
          fillPercentage: b.fillPercentage,
        })),
    };

    if (input.assignedTasks.length === 0 && input.smartBins.length === 0) {
        return { success: true, data: {
            optimizedRoute: [],
            estimatedTotalDistanceKm: 0,
            estimatedTotalTravelTimeMinutes: 0,
            optimizationSummary: 'No tasks or overflowing bins to route.'
        } };
    }
    
    const result = await aiPoweredRouteOptimization(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate optimized route. Please try again later.' };
  }
}
