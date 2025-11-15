import React, { useCallback, useMemo, useState } from "react";
import { Dimensions, ScrollView, View, RefreshControl } from "react-native";
import { Button, Card, Icon, Text } from "react-native-paper";
import { stylesTabs } from "./styles";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import useTransactions from "../../../hooks/useTransactions";
import {
  calculateMonthlyExpenses,
  calculateTotals,
} from "../../../utils/calculation";
import { formatCurrency, getCurrentMonth } from "../../../utils/formatting";
import ExpensePieChart from "../../../components/expensePieChart/expensePieChart";
import EmptyState from "../../../components/emptyState/EmptyState";
import TransactionItem from "../../../components/transactionItem/transactionItem";
import SkeletonHome from "../../../components/skelentons/skeletonHome";

export default function Home() {
  const month = getCurrentMonth();
  const navigation = useNavigation<any>();
  const { transactions, fetchTransactions, loading, setLoading, error } = useTransactions();
  const screenWidth = Dimensions.get("window").width;
  const [refreshing, setRefreshing] = useState(false);


  useFocusEffect(
    useCallback(() => {
      fetchTransactions();
      setLoading(false);
    }, [fetchTransactions])
  );

  // 🔹 Calcula totais
  const { income, expenses, currentBalance } = useMemo(
    () => calculateTotals(transactions),
    [transactions]
  );

  // 🔹 Gera agrupamento de despesas por categoria
  const monthlyExpenses = useMemo(
    () => calculateMonthlyExpenses(transactions),
    [transactions]
  );

  // 🔹 Dados do gráfico
  const dataPie = useMemo(
    () =>
      monthlyExpenses.map((expense) => ({
        x: expense.type,
        y: expense.value,
        fill: expense.color,
        icon: expense.icon,
      })),
    [monthlyExpenses]
  );

  // 🔹 Transações recentes ordenadas
  const recentTransactions = useMemo(
    () =>
      transactions
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        .slice(0, 5),
    [transactions]
  );

  const handleTransactions = useCallback(() => {
    navigation.navigate("Transactions");
  }, [navigation]);

  const handleAddTransaction = useCallback(() => {
    navigation.navigate("PrivateStacks", { screen: "Adicionar Transação" });
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTransactions();
    setLoading(false);
    setRefreshing(false);
  }, [fetchTransactions]);

  if (loading) {
    console.log(loading)
    return (
      <SkeletonHome />
    );
  }

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: "#fff" }}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["#0000ff"]} // Cor do indicador (Android)
            tintColor="#0000ff" // Cor do indicador (iOS)
          />
        }
      >
        {/* 🔹 Cabeçalho */}
        <View style={stylesTabs.header}>
          <Text style={stylesTabs.title}>
            <Icon source="account-circle" color={"black"} size={28} /> Resumo de{" "}
            {month}
          </Text>
          <Icon source="bell" color={"black"} size={28} />
        </View>

        {/* 🔹 Mensagem de erro */}
        {error && (
          <View style={stylesTabs.errorContainer}>
            <Text style={stylesTabs.errorText}>{error}</Text>
          </View>
        )}

        {/* 🔹 Saldo Atual */}
        <View style={stylesTabs.section}>
          <View style={stylesTabs.cardBalance}>
            <Card mode="elevated">
              <Card.Content>
                <Text variant="bodyMedium">Saldo Atual</Text>
                <Text style={stylesTabs.values}>
                  {formatCurrency(currentBalance)}
                </Text>
              </Card.Content>
            </Card>
          </View>

          {/* 🔹 Receitas e Despesas */}
          <View style={stylesTabs.cardIncomeExpense}>
            <Card mode="elevated">
              <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                <Icon source="arrow-up-circle" color={"green"} size={50} />
                <View style={{ marginLeft: 12 }}>
                  <Text variant="bodyMedium">Receita do mês</Text>
                  <Text
                    style={{ fontWeight: "bold", color: "green", fontSize: 25 }}
                  >
                    {formatCurrency(income)}
                  </Text>
                </View>
              </Card.Content>
            </Card>

            <Card mode="elevated">
              <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                <Icon source="arrow-down-circle" color={"orange"} size={50} />
                <View style={{ marginLeft: 12 }}>
                  <Text variant="bodyMedium">Despesa do mês</Text>
                  <Text
                    style={{
                      fontWeight: "bold",
                      color: "orange",
                      fontSize: 25,
                    }}
                  >
                    {formatCurrency(expenses)}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          </View>
        </View>

        {/* 🔹 Maiores Despesas */}
        {dataPie.length > 0 ? (
          <View style={stylesTabs.section}>
            <Text style={stylesTabs.title}>Maiores Despesas</Text>
            <ExpensePieChart
              data={dataPie}
              expenses={expenses}
              screenWidth={screenWidth}
            />
          </View>
        ) : (
          <View style={stylesTabs.section}>
            <Text style={stylesTabs.title}>Maiores Despesas</Text>
            <EmptyState type="expenses" />
          </View>
        )}

        {/* 🔹 Transações Recentes */}
        <View style={stylesTabs.section}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={stylesTabs.title}>Transações Recentes</Text>
            <Text
              style={{ fontWeight: "bold", color: "purple", fontSize: 14 }}
              onPress={handleTransactions}
            >
              Ver mais
            </Text>
          </View>

          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <EmptyState type="transactions" />
          )}
        </View>
      </ScrollView>

      {/* 🔹 Botão flutuante */}
      <View style={stylesTabs.button}>
        <Button
          mode="contained"
          onPress={handleAddTransaction}
          style={stylesTabs.fabButton}
        >
          <Text style={stylesTabs.addButton}>+</Text>
        </Button>
      </View>
    </>
  );
}
