"use server";

import {
  predictIncomeFromConsumption,
  type PredictIncomeInput,
  type PredictIncomeOutput,
} from "@/ai/flows/predict-income-from-consumption";
import {
  askCreditCoach,
  type CreditCoachInput,
} from "@/ai/flows/credit-coach-flow";
import {
  calculateSavings
} from "@/ai/flows/savings-calculator-flow";
import type { SavingsCalculatorInput, SavingsCalculatorOutput } from "@/ai/schemas/savings-calculator-schema";


export async function getIncomePrediction(
  data: PredictIncomeInput
): Promise<PredictIncomeOutput> {
  // In a real application, you would add validation and error handling here.
  try {
    const result = await predictIncomeFromConsumption(data);
    return result;
  } catch (error) {
    console.error("Error in getIncomePrediction:", error);
    // This is a simplified error response.
    // In a real app, you might want a more structured error object.
    return {
      predictedIncomeCategory: 'Error',
      confidenceLevel: 0,
      reasoning: 'An error occurred while processing your request. Please try again.'
    }
  }
}

export async function getCreditCoachResponse(
  data: CreditCoachInput
): Promise<string> {
  try {
    const result = await askCreditCoach(data);
    return result.answer;
  } catch (error) {
    console.error("Error in getCreditCoachResponse:", error);
    return "I'm sorry, but I encountered an error while trying to answer your question. Please try again in a moment.";
  }
}

export async function getSavingsCalculation(
  data: SavingsCalculatorInput
): Promise<SavingsCalculatorOutput> {
  try {
    const result = await calculateSavings(data);
    return result;
  } catch (error) {
    console.error("Error in getSavingsCalculation:", error);
    // Return a default/error structure that matches the expected output
    return {
      recommendationText: "I'm sorry, but I couldn't generate a savings plan right now. Please check your inputs and try again.",
      totalMonthlySaving: 0,
      totalSavingPercentage: 0,
      fixedDeposit: {
        amount: 0,
        percentage: 0,
        tenure: 0,
        estimatedReturns: 0,
      },
      stockMarket: {
        amount: 0,
        percentage: 0,
        timeHorizon: "0",
        estimatedReturns: 0,
      },
    };
  }
}
