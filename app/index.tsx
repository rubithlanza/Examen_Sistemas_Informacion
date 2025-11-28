// screens/LoanScreen.tsx
import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import AmortizationPlan from "../components/AmortizationPlan";
import LoanForm from "../components/LoanForm";
import "../global.css";
import useLoanCalculator from "../hooks/useLoanCalculator";

export default function LoanScreen() {
  const { computeSchedule } = useLoanCalculator();
  const [result, setResult] = useState<{
    financedAmount: number;
    monthlyAnnuity: number;
    schedule: any[];
  } | null>(null);

  const handleSubmit = (inputs: any) => {
    const res = computeSchedule(inputs);
    setResult(res);
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text className="text-2xl font-semibold mb-4">Calculadora de Préstamo</Text>

        <LoanForm onSubmit={handleSubmit} />

        {result && (
          <AmortizationPlan
            financedAmount={result.financedAmount}
            monthlyAnnuity={result.monthlyAnnuity}
            schedule={result.schedule}
          />
        )}
      </ScrollView>
    </View>
  );
}
