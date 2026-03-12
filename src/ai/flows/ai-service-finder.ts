'use server';
/**
 * @fileOverview An AI-powered tool that analyzes a user's industrial project or problem
 * description and recommends the most relevant Level 3 Industrial services.
 *
 * - identifyRelevantServices - A function that handles the service identification process.
 * - IdentifyRelevantServicesInput - The input type for the identifyRelevantServices function.
 * - IdentifyRelevantServicesOutput - The return type for the identifyRelevantServices function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IdentifyRelevantServicesInputSchema = z.object({
  projectDescription: z.string().describe("A detailed description of the user's industrial project, problem, or needs."),
});
export type IdentifyRelevantServicesInput = z.infer<typeof IdentifyRelevantServicesInputSchema>;

const IdentifyRelevantServicesOutputSchema = z.object({
  identifiedServices: z.array(
    z.object({
      serviceName: z.string().describe('The name of the Level 3 Industrial service that is relevant.'),
      explanation: z.string().describe('A brief explanation of why this service is relevant to the user\'s project/problem.'),
    })
  ).describe('A list of Level 3 Industrial services relevant to the user\'s described project or problem.'),
  overallRecommendation: z.string().describe('An overall recommendation or summary based on the identified services.'),
  nextSteps: z.string().describe('Suggested next steps for the user, such as contacting Level 3 Industrial for a consultation.'),
});
export type IdentifyRelevantServicesOutput = z.infer<typeof IdentifyRelevantServicesOutputSchema>;

export async function identifyRelevantServices(input: IdentifyRelevantServicesInput): Promise<IdentifyRelevantServicesOutput> {
  return identifyRelevantServicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyRelevantServicesPrompt',
  input: { schema: IdentifyRelevantServicesInputSchema },
  output: { schema: IdentifyRelevantServicesOutputSchema },
  prompt: `You are an AI assistant for Level 3 Industrial, a professional industrial services company. Your goal is to help potential clients understand which of our services are most relevant to their industrial projects or problems.

Here are the services Level 3 Industrial offers, along with their descriptions, common use cases, and industries served:

Service Name: Industrial Cleanup & Site Recovery
Description: Rapid and thorough cleanup of industrial sites after incidents, spills, or routine maintenance, ensuring safety and compliance.
Common Use Cases: Post-incident cleanup, hazardous material removal, routine facility deep cleaning, waste management.
Industries Served: Manufacturing, Warehousing, Chemical Processing, Energy.
---
Service Name: Machine Removal & Equipment Disposal
Description: Safe and efficient removal, dismantling, and disposal of old or obsolete machinery and equipment from industrial facilities.
Common Use Cases: Facility upgrades, plant decommissioning, equipment liquidation, relocation.
Industries Served: Automotive Manufacturing, Industrial Manufacturing, Warehousing.
---
Service Name: Industrial Trenching & Utility Work
Description: Precision trenching for underground utilities (electrical, data, water, gas) in industrial environments, ensuring minimal disruption.
Common Use Cases: New construction, utility upgrades, repairs, facility expansion.
Industries Served: All industrial facilities, Energy, Utilities.
---
Service Name: Facility Renovations & Modifications
Description: Comprehensive services for modifying, renovating, and reconfiguring industrial spaces to optimize layout, improve efficiency, or accommodate new equipment.
Common Use Cases: Plant re-layout, office build-outs within industrial settings, structural modifications, building expansions.
Industries Served: Manufacturing, Warehousing, Automotive Manufacturing.
---
Service Name: Industrial Project Coordination
Description: Expert management and coordination of complex industrial projects, ensuring seamless execution, adherence to timelines, and budget control.
Common Use Cases: Large-scale facility projects, multi-vendor coordination, project oversight.
Industries Served: All industrial facilities, Industrial Contractors.
---
Service Name: Emergency Industrial Response
Description: Immediate, rapid-response services for critical industrial incidents such as spills, equipment failure, or structural damage, minimizing downtime.
Use Cases: Unexpected breakdowns, urgent cleanup, rapid repair facilitation.
Industries Served: All industrial facilities, particularly those with 24/7 operations.
---

A potential client has described their project or problem. Analyze their description carefully and identify which Level 3 Industrial services are most relevant. For each relevant service, explain briefly why it is a good fit. Also provide an overall recommendation and clear next steps for the client, including encouraging them to contact Level 3 Industrial.

Client's Project/Problem Description:
{{{projectDescription}}}
`,
});

const identifyRelevantServicesFlow = ai.defineFlow(
  {
    name: 'identifyRelevantServicesFlow',
    inputSchema: IdentifyRelevantServicesInputSchema,
    outputSchema: IdentifyRelevantServicesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
