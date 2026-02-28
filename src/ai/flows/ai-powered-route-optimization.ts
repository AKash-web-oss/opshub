'use server';
/**
 * @fileOverview This file defines a Genkit flow for optimizing sanitation worker routes.
 *
 * - aiPoweredRouteOptimization - A function that calculates the most efficient and fuel-optimized pickup route.
 * - AiPoweredRouteOptimizationInput - The input type for the aiPoweredRouteOptimization function.
 * - AiPoweredRouteOptimizationOutput - The return type for the aiPoweredRouteOptimization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AiPoweredRouteOptimizationInputSchema = z.object({
  currentLocation: z.object({
    latitude: z.number().describe('The current latitude of the worker.'),
    longitude: z.number().describe('The current longitude of the worker.'),
  }).describe('The current geographic location of the sanitation worker.'),
  assignedTasks: z.array(
    z.object({
      id: z.string().describe('Unique identifier for the task.'),
      description: z.string().describe('A brief description of the task.'),
      latitude: z.number().describe('Latitude of the task location.'),
      longitude: z.number().describe('Longitude of the task location.'),
      priority: z.enum(['High', 'Medium', 'Low']).optional().describe('Priority level of the task, if applicable.'),
    })
  ).describe('A list of tasks assigned to the worker.'),
  smartBins: z.array(
    z.object({
      id: z.string().describe('Unique identifier for the smart bin.'),
      name: z.string().describe('Name or label for the smart bin.'),
      latitude: z.number().describe('Latitude of the smart bin location.'),
      longitude: z.number().describe('Longitude of the smart bin location.'),
      fillPercentage: z.number().min(0).max(100).describe('Current fill percentage of the smart bin (0-100).'),
    })
  ).describe('A list of smart bins to be monitored or collected.'),
}).describe('Input for the AI-powered route optimization, including worker location, tasks, and smart bins.');

export type AiPoweredRouteOptimizationInput = z.infer<typeof AiPoweredRouteOptimizationInputSchema>;

// Output Schema
const AiPoweredRouteOptimizationOutputSchema = z.object({
  optimizedRoute: z.array(
    z.object({
      type: z.enum(['task', 'bin']).describe('The type of stop: either a task or a smart bin.'),
      id: z.string().describe('The unique ID of the task or bin.'),
      description: z.string().optional().describe('Description of the task (if type is "task").'),
      name: z.string().optional().describe('Name of the smart bin (if type is "bin").'),
      latitude: z.number().describe('Latitude of the stop.'),
      longitude: z.number().describe('Longitude of the stop.'),
    })
  ).describe('An ordered list of stops (tasks and smart bins) for the optimized route.'),
  estimatedTotalDistanceKm: z.number().describe('The estimated total distance of the optimized route in kilometers.'),
  estimatedTotalTravelTimeMinutes: z.number().describe('The estimated total travel time for the optimized route in minutes.'),
  optimizationSummary: z.string().describe('A brief summary of the route optimization strategy and key considerations.'),
}).describe('Output for the AI-powered route optimization, including the optimized route and estimates.');

export type AiPoweredRouteOptimizationOutput = z.infer<typeof AiPoweredRouteOptimizationOutputSchema>;

// Wrapper function for the flow
export async function aiPoweredRouteOptimization(
  input: AiPoweredRouteOptimizationInput
): Promise<AiPoweredRouteOptimizationOutput> {
  return aiPoweredRouteOptimizationFlow(input);
}

// Define the prompt
const routeOptimizationPrompt = ai.definePrompt({
  name: 'routeOptimizationPrompt',
  input: { schema: AiPoweredRouteOptimizationInputSchema },
  output: { schema: AiPoweredRouteOptimizationOutputSchema },
  prompt: `You are an expert in logistics and route optimization for sanitation services. Your goal is to create the most efficient and fuel-optimized pickup route for a sanitation worker, minimizing travel distance and time. You need to consider the worker's current location, assigned tasks, and smart bin statuses.\n\nPrioritize tasks based on urgency (High > Medium > Low) and smart bins based on their fill percentage (higher percentage means higher priority). The route must start from the worker's current location and visit all assigned tasks and smart bins.\n\nWorker's Current Location:\n  Latitude: {{{currentLocation.latitude}}}, Longitude: {{{currentLocation.longitude}}}\n\nAssigned Tasks:\n{{#if assignedTasks}}\n  {{#each assignedTasks}}\n  - Type: Task, ID: {{{id}}}, Description: {{{description}}}, Location: (Lat: {{{latitude}}}, Lon: {{{longitude}}}), Priority: {{{priority}}}\n  {{/each}}\n{{else}}\n  No assigned tasks.\n{{/if}}\n\nSmart Bins to Monitor/Collect:\n{{#if smartBins}}\n  {{#each smartBins}}\n  - Type: Bin, ID: {{{id}}}, Name: {{{name}}}, Location: (Lat: {{{latitude}}}, Lon: {{{longitude}}}), Fill Percentage: {{{fillPercentage}}}%\n  {{/each}}\n{{else}}\n  No smart bins to monitor.\n{{/if}}\n\nBased on the above information, generate an optimized route as an ordered list of stops, starting from the worker's current location, followed by assigned tasks and smart bins. Provide estimates for total distance in kilometers and total travel time in minutes. Explain your optimization strategy briefly in the summary.\n`
});

// Define the Genkit flow
const aiPoweredRouteOptimizationFlow = ai.defineFlow(
  {
    name: 'aiPoweredRouteOptimizationFlow',
    inputSchema: AiPoweredRouteOptimizationInputSchema,
    outputSchema: AiPoweredRouteOptimizationOutputSchema,
  },
  async (input) => {
    const { output } = await routeOptimizationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate optimized route.');
    }
    return output;
  }
);
