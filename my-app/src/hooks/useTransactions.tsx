import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export interface CategoryData {
  id: string;
  description: string;
  color: string;
  icon: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface Transaction {
  id: string;
  description: string;
  value: number;
  type: number;
  date: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  category_id: string;
  category_data: CategoryData;
}

export default function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        throw new Error("Token não encontrado");
      }

      const response = await fetch(
        "http://192.168.0.103:8000/api/transactions/",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Erro ao buscar transações");
      }

      setTransactions(data);
      return data;
    } catch (err) {
      const errorMessage =
        (err as Error)?.message || "Erro ao buscar transações";
      setError(errorMessage);
      console.error(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactionsById = async (transactionId: string) => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const response = await fetch(
        `http://192.168.0.103:8000/api/transactions/${transactionId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      const data = await response.json();

      if (!response.ok)
        throw new Error(data?.message || "Erro ao buscar transação");

      setTransaction(data); // 👈 salva um único objeto
      return data;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    transaction,
    transactions,
    fetchTransactions,
    loading,
    setLoading,
    error,
    fetchTransactionsById,
  };
}
