"use server";

import {
  predictIncomeFromConsumption,
  type PredictIncomeInput,
  type PredictIncomeOutput,
} from "@/ai/flows/predict-income-from-consumption";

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
