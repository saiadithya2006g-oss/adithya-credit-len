'use server';
/**
 * @fileOverview A Genkit flow for an AI credit coach assistant.
 *
 * - askCreditCoach - A function that provides answers to user questions about their credit.
 * - CreditCoachInput - The input type for the askCreditCoach function.
 * - CreditCoachOutput - The return type for the askCreditCoach function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CreditDataSchema = z.object({
  compositeScore: z.number().describe('The overall credit score of the user.'),
  riskBand: z.string().describe('The user\'s current risk category.'),
  repaymentScore: z.number().describe('Score component related to repayment history.'),
  incomeScore: z.number().describe('Score component related to income level.'),
  loanUtilizationScore: z.number().describe('Score component related to how much of their available credit the user is using.'),
  loans: z.array(z.object({
    loanAmount: z.number(),
    repaymentStatus: z.string(),
    emiPaid: z.number(),
    loanTenure: z.number(),
  })).optional().describe('A list of the user\'s recent loans.'),
  scoreHistory: z.array(z.object({
    month: z.string(),
    score: z.number(),
  })).optional().describe('The user\'s credit score trend over the last few months.'),
});


const CreditCoachInputSchema = z.object({
  query: z.string().describe('The user\'s question about their credit.'),
  creditData: CreditDataSchema.describe('The user\'s relevant credit data.'),
});

export type CreditCoachInput = z.infer<typeof CreditCoachInputSchema>;

const CreditCoachOutputSchema = z.object({
  answer: z.string().describe('A helpful and conversational answer to the user\'s question.'),
});

export type CreditCoachOutput = z.infer<typeof CreditCoachOutputSchema>;

export async function askCreditCoach(
  input: CreditCoachInput
): Promise<CreditCoachOutput> {
  return creditCoachFlow(input);
}

const prompt = ai.definePrompt({
  name: 'creditCoachPrompt',
  input: { schema: CreditCoachInputSchema },
  output: { schema: CreditCoachOutputSchema },
  prompt: `You are an expert, friendly, and supportive AI credit coach for the NBCFDC. Your audience is often first-time borrowers or from underserved communities, so your language must be simple, encouraging, and clear. Do not use technical jargon.

  A user has asked a question about their credit health. Use the provided user data to give a helpful and contextual answer.

  User's Question:
  "{{{query}}}"

  User's Credit Data:
  - Current Credit Score: {{{creditData.compositeScore}}}
  - Risk Category: {{{creditData.riskBand}}}
  - Repayment Score: {{{creditData.repaymentScore}}}/100
  - Income Score: {{{creditData.incomeScore}}}/100
  - Loan Utilization Score: {{{creditData.loanUtilizationScore}}}/100
  - Score Trend: {{#if creditData.scoreHistory}}{{#each creditData.scoreHistory}} ({{month}}: {{score}}) {{/each}}{{else}}No score history available.{{/if}}
  - Loan History: {{#if creditData.loans}}{{#each creditData.loans}}Loan of {{loanAmount}} with status '{{repaymentStatus}}'. {{/each}}{{else}}No active loans.{{/if}}

  Your Task:
  1.  Analyze the user's question and their data.
  2.  Provide a clear, simple, and supportive answer.
  3.  If they ask for improvement tips, provide actionable, easy-to-understand advice.
  4.  Maintain a conversational and encouraging tone.
  5.  Do NOT provide legal or investment advice.
  6.  If the user's data seems incomplete, provide general best-practice advice.
  
  Example Answer for "Why did my score drop?":
  "It looks like your score may have dipped recently. Sometimes this can happen due to a late payment or if you've recently taken out a new loan. Making sure all your payments are on time is the best way to help your score recover. You're doing great, and small dips are often temporary!"
  `,
});

const creditCoachFlow = ai.defineFlow(
  {
    name: 'creditCoachFlow',
    inputSchema: CreditCoachInputSchema,
    outputSchema: CreditCoachOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
