'use server';
/**
 * @fileOverview An AI agent for intelligent complaint prioritization.
 *
 * - intelligentComplaintPrioritization - A function that handles the complaint prioritization process.
 * - IntelligentComplaintPrioritizationInput - The input type for the intelligentComplaintPrioritization function.
 * - IntelligentComplaintPrioritizationOutput - The return type for the intelligentComplaintPrioritization function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntelligentComplaintPrioritizationInputSchema = z.object({
  content: z.string().describe('The detailed description of the complaint.'),
  location: z.string().describe('The geographical location or address of the complaint.'),
  type: z.string().describe('The category or type of the complaint (e.g., garbage overflow, drainage block, road damage).'),
});
export type IntelligentComplaintPrioritizationInput = z.infer<typeof IntelligentComplaintPrioritizationInputSchema>;

const IntelligentComplaintPrioritizationOutputSchema = z.object({
  priority: z.enum(['High', 'Medium', 'Low']).describe('The suggested priority level for the complaint.'),
  reason: z.string().describe('A brief explanation for the assigned priority level.'),
});
export type IntelligentComplaintPrioritizationOutput = z.infer<typeof IntelligentComplaintPrioritizationOutputSchema>;

export async function intelligentComplaintPrioritization(
  input: IntelligentComplaintPrioritizationInput
): Promise<IntelligentComplaintPrioritizationOutput> {
  return intelligentComplaintPrioritizationFlow(input);
}

const complaintPrioritizationPrompt = ai.definePrompt({
  name: 'complaintPrioritizationPrompt',
  input: { schema: IntelligentComplaintPrioritizationInputSchema },
  output: { schema: IntelligentComplaintPrioritizationOutputSchema },
  prompt: `You are an expert ward supervisor for CleanMadurai, responsible for assessing and prioritizing complaints based on their content, location, and type.
Your goal is to assign an appropriate priority level (High, Medium, or Low) and provide a concise reason for your decision.

Consider the following guidelines for prioritization:
- High: Issues that pose immediate danger to public health, safety, or severe environmental impact (e.g., large-scale garbage overflow blocking public access, major sewage leaks, critical road damage in a high-traffic area).
- Medium: Issues that require timely attention but are not immediately critical (e.g., moderate garbage accumulation, minor drainage issues, general maintenance requests).
- Low: Non-urgent issues that can be addressed during routine maintenance or when resources are available (e.g., small litter, aesthetic concerns, minor infrastructure repairs).

Complaint Details:
Content: {{{content}}}
Location: {{{location}}}
Type: {{{type}}}

Based on these details, determine the priority and provide a brief reason.`,
});

const intelligentComplaintPrioritizationFlow = ai.defineFlow(
  {
    name: 'intelligentComplaintPrioritizationFlow',
    inputSchema: IntelligentComplaintPrioritizationInputSchema,
    outputSchema: IntelligentComplaintPrioritizationOutputSchema,
  },
  async (input) => {
    const { output } = await complaintPrioritizationPrompt(input);
    return output!;
  }
);
