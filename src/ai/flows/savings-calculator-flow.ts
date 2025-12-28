'use server';
/**
 * @fileOverview An AI-powered flow to create a personalized savings plan.
 *
 * - calculateSavings - Generates a savings breakdown based on user inputs.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
  SavingsCalculatorInputSchema,
  type SavingsCalculatorInput,
  SavingsCalculatorOutputSchema,
  type SavingsCalculatorOutput,
} from '@/ai/schemas/savings-calculator-schema';


// This is a TypeScript function, not a Genkit tool. It runs server-side.
// It contains the core logic for the calculation.
const performSavingsCalculation = (input: SavingsCalculatorInput): SavingsCalculatorOutput => {
    const { monthlyIncome, monthlyExpenses, riskPreference, investmentHorizon, savingsGoal } = input;

    // 1. Determine Total Savings
    let savingPercentage = 0.20; // Default 20%
    if (monthlyExpenses && monthlyIncome > monthlyExpenses) {
        savingPercentage = Math.max(0.1, (monthlyIncome - monthlyExpenses) / monthlyIncome);
    } else {
        // Adjust default based on goal
        if (savingsGoal === 'Growth') savingPercentage = 0.25;
        if (savingsGoal === 'Emergency') savingPercentage = 0.15;
    }
    const totalMonthlySaving = monthlyIncome * savingPercentage;

    // 2. Determine Savings Split (FD vs. Stocks)
    let stockAllocation = 0.40; // Default 40% to stocks

    // Adjust based on risk
    if (riskPreference === 'Low') stockAllocation = 0.15;
    if (riskPreference === 'High') stockAllocation = 0.65;
    
    // Adjust based on horizon
    if (investmentHorizon === 'Short-term') stockAllocation = Math.min(stockAllocation, 0.20);
    if (investmentHorizon === 'Long-term') stockAllocation = Math.max(stockAllocation, 0.50);

    // Adjust based on goal
    if (savingsGoal === 'Emergency') stockAllocation = 0.10; // Prioritize safety
    if (savingsGoal === 'Growth') stockAllocation = Math.max(stockAllocation, 0.60); // Prioritize growth
    if (savingsGoal === 'Stability') stockAllocation = Math.min(stockAllocation, 0.30);


    const fdAllocation = 1 - stockAllocation;

    const fdAmount = totalMonthlySaving * fdAllocation;
    const stockAmount = totalMonthlySaving * stockAllocation;

    // 3. Calculate Estimated Returns (DEMO VALUES)
    const fdInterestRate = 0.07; // 7% annual
    const fdTenure = investmentHorizon === 'Short-term' ? 12 : 36;
    const fdMaturity = fdAmount * (1 + fdInterestRate * (fdTenure / 12));

    const stockInterestRate = 0.12; // 12% annual assumption
    const stockHorizonYears = investmentHorizon === 'Short-term' ? 3 : 10;
    // Simplified compound interest for demo
    const stockMaturity = stockAmount * Math.pow((1 + stockInterestRate), stockHorizonYears);

    return {
        recommendationText: '', // This will be filled by the AI
        totalMonthlySaving: Math.round(totalMonthlySaving),
        totalSavingPercentage: savingPercentage * 100,
        fixedDeposit: {
            amount: Math.round(fdAmount),
            percentage: Math.round(fdAllocation * 100),
            tenure: fdTenure,
            estimatedReturns: Math.round(fdMaturity),
        },
        stockMarket: {
            amount: Math.round(stockAmount),
            percentage: Math.round(stockAllocation * 100),
            timeHorizon: `${stockHorizonYears}`,
            estimatedReturns: Math.round(stockMaturity),
        }
    };
};


export async function calculateSavings(
  input: SavingsCalculatorInput
): Promise<SavingsCalculatorOutput> {
  return savingsCalculatorFlow(input);
}


const savingsCalculatorFlow = ai.defineFlow(
  {
    name: 'savingsCalculatorFlow',
    inputSchema: SavingsCalculatorInputSchema,
    outputSchema: SavingsCalculatorOutputSchema,
  },
  async (input) => {
    // First, run the deterministic calculation.
    const calculationResult = performSavingsCalculation(input);

    // Then, use an AI prompt to generate the friendly explanation.
    const prompt = ai.definePrompt({
      name: 'savingsPlanExplainer',
      input: { schema: z.object({ 
        input: SavingsCalculatorInputSchema, 
        result: SavingsCalculatorOutputSchema 
      }) },
      output: { schema: z.object({ recommendationText: z.string() }) },
      prompt: `You are a friendly and encouraging financial coach. A user has provided their financial details and you have run calculations for a savings plan. Your task is to explain this plan to the user in a simple, clear, and reassuring way.

      User's Details:
      - Goal: {{{input.savingsGoal}}}
      - Risk Tolerance: {{{input.riskPreference}}}
      - Time Horizon: {{{input.investmentHorizon}}}

      Your Calculated Plan:
      - Total Monthly Saving: {{{result.totalMonthlySaving}}}
      - Allocation: {{{result.fixedDeposit.percentage}}}% to Fixed Deposits (low-risk) and {{{result.stockMarket.percentage}}}% to Stock Market-linked savings (higher-risk for long-term growth).

      Your Task:
      Write a short, conversational paragraph (2-4 sentences) explaining WHY this plan makes sense for them.
      - If their risk is 'Low' or goal is 'Emergency'/'Stability', emphasize the safety of FDs.
      - If their risk is 'High' or goal is 'Growth', emphasize the long-term potential of the stock market.
      - If it's 'Medium' or 'Mixed', explain the benefit of a balanced approach.
      - Be positive and encouraging. Do not give financial advice or guarantee returns.

      Example for a 'Medium' risk user:
      "Great job on planning your savings! Based on your balanced approach, we suggest a mix of stability and growth. A good portion goes into Fixed Deposits for safety, while the rest is for the long-term, giving it potential to grow with the market. This strategy helps you build a solid foundation while aiming for a bigger future."
      `
    });

    const { output } = await prompt({ input, result: calculationResult });

    // Combine the AI text with the calculated numbers.
    return {
      ...calculationResult,
      recommendationText: output?.recommendationText || "Here is your personalized savings plan.",
    };
  }
);
