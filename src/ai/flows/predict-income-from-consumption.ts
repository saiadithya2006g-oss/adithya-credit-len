// This file is used to define the Genkit flow for predicting a beneficiary's income level using consumption data.

'use server';

/**
 * @fileOverview Predicts a beneficiary's income level from consumption data.
 *
 * - predictIncomeFromConsumption - A function that handles the income prediction process.
 * - PredictIncomeInput - The input type for the predictIncomeFromConsumption function.
 * - PredictIncomeOutput - The return type for the predictIncomeFromConsumption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictIncomeInputSchema = z.object({
  electricityBillData: z
    .string()
    .optional()
    .describe(
      'Electricity bill data as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Updated description
    ),
  mobileRechargeData: z
    .string()
    .optional()
    .describe(
      'Mobile recharge data as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Updated description
    ),
  utilityBillsData: z
    .string()
    .optional()
    .describe(
      'Utility bills data as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Updated description
    ),
  socioEconomicSurveyData: z
    .string()
    .optional()
    .describe(
      'Optional socio-economic survey data as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});

export type PredictIncomeInput = z.infer<typeof PredictIncomeInputSchema>;

const PredictIncomeOutputSchema = z.object({
  predictedIncomeCategory: z
    .string()
    .describe('The predicted income category of the beneficiary.'),
  confidenceLevel: z
    .number()
    .describe(
      'A numerical value between 0 and 1 indicating the confidence level of the prediction.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the model predicted that income category based on the data provided.'
    ),
});

export type PredictIncomeOutput = z.infer<typeof PredictIncomeOutputSchema>;

export async function predictIncomeFromConsumption(
  input: PredictIncomeInput
): Promise<PredictIncomeOutput> {
  return predictIncomeFromConsumptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictIncomePrompt',
  input: {schema: PredictIncomeInputSchema},
  output: {schema: PredictIncomeOutputSchema},
  prompt: `You are an AI assistant specializing in predicting income categories based on consumption data for the NBCFDC (National Backward Classes Finance and Development Corporation).

  Analyze the provided consumption data (electricity bills, mobile recharge data, utility bills, and socio-economic survey data) to predict the beneficiary's income category.

  Consider the following income categories:
  - Very Low Income (Below ₹10,000 per month)
  - Low Income (₹10,000 - ₹25,000 per month)
  - Medium Income (₹25,001 - ₹50,000 per month)
  - High Income (₹50,001 - ₹1,00,000 per month)
  - Very High Income (Above ₹1,00,000 per month)

  Data provided:
  {{#if electricityBillData}}Electricity Bill Data: {{media url=electricityBillData}}{{/if}}
  {{#if mobileRechargeData}}Mobile Recharge Data: {{media url=mobileRechargeData}}{{/if}}
  {{#if utilityBillsData}}Utility Bills Data: {{media url=utilityBillsData}}{{/if}}
  {{#if socioEconomicSurveyData}}Socio-Economic Survey Data: {{media url=socioEconomicSurveyData}}{{/if}}

  Based on the provided data, predict the income category and provide a confidence level (0 to 1) for your prediction.  Also, provide a brief reasoning for your prediction.
  Output in JSON format.
  `, // Updated prompt with income categories, conditional data inclusion using Handlebars, and JSON output request
});

const predictIncomeFromConsumptionFlow = ai.defineFlow(
  {
    name: 'predictIncomeFromConsumptionFlow',
    inputSchema: PredictIncomeInputSchema,
    outputSchema: PredictIncomeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
