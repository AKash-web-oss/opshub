'use server';
/**
 * @fileOverview A Genkit flow for predicting smart bin overflows.
 *
 * - predictiveBinOverflowAlerts - A function that predicts if a smart bin is likely to overflow soon.
 * - PredictiveBinOverflowAlertsInput - The input type for the predictiveBinOverflowAlerts function.
 * - PredictiveBinOverflowAlertsOutput - The return type for the predictiveBinOverflowAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const PredictiveBinOverflowAlertsInputSchema = z.object({
  binId: z.string().describe('Unique identifier for the smart bin.'),
  currentFillPercentage: z.number().min(0).max(100).describe('Current fill level of the bin (0-100).'),
  lastCollectedTime: z.string().datetime().describe('ISO 8601 formatted string of the last collection time.'),
  historicalFillRates: z.array(z.object({
    timestamp: z.string().datetime().describe('ISO 8601 formatted timestamp for the historical data point.'),
    fillPercentage: z.number().min(0).max(100).describe('Fill percentage at that timestamp.'),
  })).describe('Array of historical fill rate data points for the bin.'),
  averageDailyFillRate: z.number().optional().describe('Pre-calculated average fill rate per day for this bin.'),
  capacityLitres: z.number().optional().describe('Total capacity of the bin in litres.'),
});
export type PredictiveBinOverflowAlertsInput = z.infer<typeof PredictiveBinOverflowAlertsInputSchema>;

// Output Schema
const PredictiveBinOverflowAlertsOutputSchema = z.object({
  binId: z.string().describe('The ID of the bin for which the prediction is made.'),
  isLikelyToOverflow: z.boolean().describe('True if overflow is predicted soon (e.g., within 24-48 hours), false otherwise.'),
  predictedOverflowTime: z.string().datetime().optional().describe('ISO 8601 formatted string of the predicted overflow time, if `isLikelyToOverflow` is true.'),
  confidenceScore: z.number().min(0).max(1).describe('A score from 0 to 1 indicating confidence in the prediction (1 being very confident).'),
  reasoning: z.string().describe('Explanation for the prediction, detailing the factors considered (e.g., high fill rate, historical trends).'),
});
export type PredictiveBinOverflowAlertsOutput = z.infer<typeof PredictiveBinOverflowAlertsOutputSchema>;

export async function predictiveBinOverflowAlerts(input: PredictiveBinOverflowAlertsInput): Promise<PredictiveBinOverflowAlertsOutput> {
  return predictiveBinOverflowAlertsFlow(input);
}

const predictiveBinOverflowAlertsPrompt = ai.definePrompt({
  name: 'predictiveBinOverflowAlertsPrompt',
  input: {schema: PredictiveBinOverflowAlertsInputSchema},
  output: {schema: PredictiveBinOverflowAlertsOutputSchema},
  prompt: `You are an AI assistant specialized in predicting smart bin overflows for sanitation operations.\nYour task is to analyze the provided smart bin data and determine if the bin is likely to overflow soon.\n"Soon" means within the next 24-48 hours.\n\nAnalyze the current fill percentage, the last collected time, and especially the historical fill rates to identify trends.\nIf available, also consider the average daily fill rate and bin capacity.\nProvide a prediction for the specified bin, including whether it's likely to overflow soon, a predicted overflow time (if applicable), a confidence score for your prediction, and a clear reasoning for your conclusion.\n\nCurrent Bin Data:\nBin ID: {{{binId}}}\nCurrent Fill Percentage: {{{currentFillPercentage}}}%\nLast Collected Time: {{{lastCollectedTime}}}\n\n{{#if capacityLitres}}\nCapacity: {{{capacityLitres}}} litres\n{{/if}}\n\n{{#if averageDailyFillRate}}\nAverage Daily Fill Rate: {{{averageDailyFillRate}}}%\n{{/if}}\n\nHistorical Fill Rates (most recent first, if available):\n{{#if historicalFillRates}}\n{{#each historicalFillRates}}\n- Timestamp: {{{timestamp}}}, Fill Percentage: {{{fillPercentage}}}%\n{{/each}}\n{{else}}\nNo historical fill rate data available. Make a prediction based on current data and general knowledge if historical data is limited.\n{{/if}}\n\nPlease output your prediction in the specified JSON format.\n`,
});

const predictiveBinOverflowAlertsFlow = ai.defineFlow(
  {
    name: 'predictiveBinOverflowAlertsFlow',
    inputSchema: PredictiveBinOverflowAlertsInputSchema,
    outputSchema: PredictiveBinOverflowAlertsOutputSchema,
  },
  async (input) => {
    const {output} = await predictiveBinOverflowAlertsPrompt(input);
    if (!output) {
      throw new Error('Failed to get a prediction from the AI model.');
    }
    return output;
  }
);
