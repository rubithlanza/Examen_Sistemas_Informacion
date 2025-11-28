import React from "react";
import { FlatList, Text, View } from "react-native";
import type { AmortizationRow } from "../hooks/useLoanCalculator";

type Props = {
  financedAmount: number;
  monthlyAnnuity: number;
  schedule: AmortizationRow[];
};


export default function AmortizationPlan({ financedAmount, monthlyAnnuity, schedule }: Props) {
  return (
    <View className="mt-4">
      <View className="p-3 bg-gray-50 rounded mb-3">
        <Text>Monto financiado: ${financedAmount.toFixed(2)}</Text>
        <Text>Cuota (sin SVSD): ${monthlyAnnuity.toFixed(2)}</Text>
      </View>
      <FlatList 
        data={schedule}
        keyExtractor={(i) => String(i.no)}
        renderItem={({ item }) => (
          <View className="p-3 border-b flex-row justify-between">
            <View style={{ flex: 1 }}>
              <Text className="font-semibold">Cuota {item.no} — {item.date}</Text>
              <Text>Saldo: ${item.balance.toFixed(2)}</Text>
            </View>

              
            <View style={{ width: 180, alignItems: "flex-end" }}> 
              <Text>Pago total: ${item.totalPayment.toFixed(2)}</Text> d
              <Text>Int: ${item.interest.toFixed(2)}</Text>
              <Text>Prin: ${item.principal.toFixed(2)}</Text>
              <Text>SVSD: ${item.svsd.toFixed(2)}</Text>
              <Text>Mora: ${item.interestMoratorio.toFixed(2)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text className="text-center py-6">Aún no hay plan</Text>}
      />
    </View>
  );
}
