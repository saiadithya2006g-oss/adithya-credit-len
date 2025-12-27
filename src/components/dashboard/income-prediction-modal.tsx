"use client";

import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getIncomePrediction } from "@/app/actions";
import type { PredictIncomeOutput } from "@/ai/flows/predict-income-from-consumption";
import { Loader2, FileUp, Bot, BrainCircuit, Zap, BarChart } from "lucide-react";

type FileState = {
  electricityBillData?: File;
  mobileRechargeData?: File;
  utilityBillsData?: File;
  socioEconomicSurveyData?: File;
};

export function IncomePredictionModal({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<FileState>({});
  const [prediction, setPrediction] = useState<PredictIncomeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files: inputFiles } = e.target;
    if (inputFiles && inputFiles.length > 0) {
      setFiles((prev) => ({ ...prev, [name]: inputFiles[0] }));
    }
  };

  const fileToDataURI = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setPrediction(null);
    try {
      const data: { [key: string]: string } = {};
      for (const key in files) {
        const file = files[key as keyof FileState];
        if (file) {
          data[key] = await fileToDataURI(file);
        }
      }
      const result = await getIncomePrediction(data);
      setPrediction(result);
    } catch (error) {
      console.error("Prediction failed:", error);
      setPrediction({
        predictedIncomeCategory: "Error",
        confidenceLevel: 0,
        reasoning: "Failed to get prediction. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setFiles({});
    setPrediction(null);
    setIsLoading(false);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" onInteractOutside={(e) => {
        if(isLoading) e.preventDefault();
      }}>
        <DialogHeader>
          <DialogTitle>AI-Powered Income Prediction</DialogTitle>
          <DialogDescription>
            Upload consumption data to let our AI predict the beneficiary's
            income category.
          </DialogDescription>
        </DialogHeader>

        {!prediction && !isLoading && (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="electricityBillData" className="text-right">
                Electricity Bill
              </Label>
              <Input
                id="electricityBillData"
                name="electricityBillData"
                type="file"
                className="col-span-3"
                onChange={handleFileChange}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="mobileRechargeData" className="text-right">
                Mobile Recharge
              </Label>
              <Input
                id="mobileRechargeData"
                name="mobileRechargeData"
                type="file"
                className="col-span-3"
                onChange={handleFileChange}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="utilityBillsData" className="text-right">
                Utility Bills
              </Label>
              <Input
                id="utilityBillsData"
                name="utilityBillsData"
                type="file"
                className="col-span-3"
                onChange={handleFileChange}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="socioEconomicSurveyData" className="text-right">
                Survey Data
              </Label>
              <Input
                id="socioEconomicSurveyData"
                name="socioEconomicSurveyData"
                type="file"
                className="col-span-3"
                onChange={handleFileChange}
              />
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center space-y-4 py-16">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">
              AI is analyzing the data...
            </p>
          </div>
        )}

        {prediction && !isLoading && (
          <div className="py-4 space-y-6">
            <div className="text-center bg-secondary p-6 rounded-lg">
                <p className="text-sm text-muted-foreground">Predicted Income Category</p>
                <p className="text-2xl font-bold text-primary">{prediction.predictedIncomeCategory}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start space-x-3 p-4 border rounded-lg">
                    <Zap className="h-5 w-5 text-amber-500 mt-1 flex-shrink-0" />
                    <div>
                        <h4 className="font-semibold">Confidence Level</h4>
                        <p className="text-lg font-bold">{(prediction.confidenceLevel * 100).toFixed(0)}%</p>
                    </div>
                </div>
                 <div className="flex items-start space-x-3 p-4 border rounded-lg">
                    <BrainCircuit className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                        <h4 className="font-semibold">Reasoning</h4>
                        <p className="text-sm text-muted-foreground">{prediction.reasoning}</p>
                    </div>
                </div>
            </div>
          </div>
        )}

        <DialogFooter>
          {(!prediction || isLoading) && <Button onClick={handleSubmit} disabled={isLoading || Object.keys(files).length === 0}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            Predict
          </Button>}
          {prediction && !isLoading && <Button onClick={resetState}>Close</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
