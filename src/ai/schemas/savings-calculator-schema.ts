/**
 * @fileOverview Zod schemas and TypeScript types for the savings calculator flow.
 *
 * - SavingsCalculatorInputSchema - Zod schema for the input.
 * - SavingsCalculatorInput - TypeScript type for the input.
 * - SavingsCalculatorOutputSchema - Zod schema for the output.
 * - SavingsCalculatorOutput - TypeScript type for the output.
 */

import { z } from 'genkit';

export const SavingsCalculatorInputSchema = z.object({
  monthlyIncome: z.number().describe('User\'s total monthly income in their local currency.'),
  monthlyExpenses: z.number().optional().describe('User\'s essential monthly expenses (e.g., rent, food).'),
  riskPreference: z.enum(['Low', 'Medium', 'High']).describe('User\'s tolerance for investment risk.'),
  investmentHorizon: z.enum(['Short-term', 'Long-term']).describe('How long the user plans to save/invest.'),
  savingsGoal: z.enum(['Emergency', 'Stability', 'Growth', 'Mixed']).describe('The primary purpose of the savings.'),
});

export type SavingsCalculatorInput = z.infer<typeof SavingsCalculatorInputSchema>;

export const SavingsCalculatorOutputSchema = z.object({
  recommendationText: z.string().describe('A friendly, conversational text explaining the rationale behind the recommended savings split.'),
  totalMonthlySaving: z.number().describe('The total recommended amount to save each month.'),
  totalSavingPercentage: z.number().describe('The total monthly saving as a percentage of income.'),
  fixedDeposit: z.object({
    amount: z.number().describe('Amount allocated to Fixed Deposits.'),
    percentage: z.number().describe('Percentage of total savings allocated to FDs.'),
    tenure: z.number().describe('Recommended tenure in months for the FD.'),
    estimatedReturns: z.number().describe('Estimated maturity value for the FD portion after the tenure.'),
  }),
  stockMarket: z.object({
    amount: z.number().describe('Amount allocated to stock market-linked savings.'),
    percentage: z.number().describe('Percentage of total savings allocated to stocks.'),
    timeHorizon: z.string().describe('Recommended time horizon for stock investments (e.g., "5+ years").'),
    estimatedReturns: z.number().describe('Estimated long-term value for the stock portion.'),
  }),
});

export type SavingsCalculatorOutput = z.infer<typeof SavingsCalculatorOutputSchema>;
