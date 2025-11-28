// components/LoanForm.tsx
import React, { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import type { LoanInputs } from "../hooks/useLoanCalculator";

type Props = {
  onSubmit: (inputs: LoanInputs) => void;
};

export default function LoanForm({ onSubmit }: Props) {

  const [clientName, setClientName] = useState("");
  const [clientId, setClientId] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");


  const [amount, setAmount] = useState("");
  const [commissionPercent, setCommissionPercent] = useState("");
  const [annualInterest, setAnnualInterest] = useState("");
  const [termMonths, setTermMonths] = useState("");
  const [disbDate, setDisbDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  const [extraMonth, setExtraMonth] = useState("");
  const [extraAmount, setExtraAmount] = useState("");


  const [lateAnnualPercent, setLateAnnualPercent] = useState("24");

  const submit = () => {
    const amt = Number(amount);
    const comm = Number(commissionPercent);
    const annual = Number(annualInterest);
    const term = Number(termMonths);
    if (!amt || !annual || !term) {
      Alert.alert("Error", "Ingrese monto, tasa y plazo válidos");
      return;
    }
    const payload: LoanInputs = {
      clientName,
      clientId,
      clientPhone,
      clientEmail,
      amount: amt,
      commissionPercent: isNaN(comm) ? 0 : comm,
      annualInterestPercent: annual,
      termMonths: term,
      disbursementDate: disbDate,
      extraPaymentAtMonth: extraMonth ? Number(extraMonth) : undefined,
      extraPaymentAmount: extraAmount ? Number(extraAmount) : undefined,
      interestLateAnnualPercent: Number(lateAnnualPercent) || 0,
    };
    onSubmit(payload);
  };

  return (
    <View className="p-4 bg-white rounded shadow">
      <Text className="text-lg font-semibold mb-3">Datos del cliente</Text>
      <Text>Nombre</Text>
      <TextInput value={clientName} 
      onChangeText={setClientName} 
      className="border rounded px-3 py-2 mb-2" />

      <Text>ID</Text>
      <TextInput value={clientId}
       onChangeText={setClientId} 
       className="border rounded px-3 py-2 mb-2" />

      <Text>Teléfono</Text>
      <TextInput value={clientPhone} 
      onChangeText={setClientPhone} 
      className="border rounded px-3 py-2 mb-2" />

      <Text>Email</Text>
      <TextInput value={clientEmail}
       onChangeText={setClientEmail} className="border rounded px-3 py-2 mb-3" />


      <Text className="text-lg font-semibold mb-3">Datos préstamo</Text>
      <Text>Monto</Text>
      <TextInput keyboardType="numeric" value={amount} 
      onChangeText={setAmount}
       className="border rounded px-3 py-2 mb-2" />

      <Text>Comisión (%)</Text>
      <TextInput keyboardType="numeric" value={commissionPercent} 
      onChangeText={setCommissionPercent}
       className="border rounded px-3 py-2 mb-2" />

      <Text>Tasa anual (%)</Text>
      <TextInput keyboardType="numeric" value={annualInterest} 
      onChangeText={setAnnualInterest} 
      className="border rounded px-3 py-2 mb-2" />

      <Text>Plazo (meses)</Text>
      <TextInput keyboardType="numeric" value={termMonths} 
      onChangeText={setTermMonths} 
      className="border rounded px-3 py-2 mb-2" />

      <Text>Fecha desembolso (YYYY-MM-DD)</Text>
      <TextInput value={disbDate}
       onChangeText={setDisbDate}
        className="border rounded px-3 py-2 mb-2" />

      <Text>Abono extraordinario - mes ( campo opcional)</Text>
      <TextInput keyboardType="numeric" value={extraMonth} 
      onChangeText={setExtraMonth} 
      className="border rounded px-3 py-2 mb-2" />

      <Text>Abono extraordinario - monto (campo opcional)</Text>
      <TextInput keyboardType="numeric" value={extraAmount}
       onChangeText={setExtraAmount} 
       className="border rounded px-3 py-2 mb-2" />

      <Text className="mt-2">Tasa moratoria anual (%)</Text>
      <TextInput keyboardType="numeric" value={lateAnnualPercent} 
      onChangeText={setLateAnnualPercent} 
      className="border rounded px-3 py-2 mb-4" />

      <Pressable onPress={submit} className="bg-blue-600 rounded py-3 items-center">
        <Text className="text-white">Calcular Plan</Text>
      </Pressable>
    </View>
  );
}
