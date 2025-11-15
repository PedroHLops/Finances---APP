import React, { useState, useMemo, useCallback } from "react";
import { ScrollView, View, RefreshControl } from "react-native";
import {
  Button,
  Card,
  Icon,
  Menu,
  Searchbar,
  Text,
  Portal,
  Divider,
} from "react-native-paper";
import { stylesTabs } from "./styles";
import BottomDrawer from "../../../components/modal/modal";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import useTransactions from "../../../hooks/useTransactions";
import { Transaction } from "../../../hooks/useTransactions";
import { formatCurrency, formatDate } from "../../../utils/formatting";

export default function Transactions() {
  const navigation = useNavigation<any>();
  const { transactions, fetchTransactions, loading } = useTransactions();
  const [refreshing, setRefreshing] = useState(false);

  // Estados para filtros
  const [openMenu, setOpenMenu] = useState<"data" | "type" | "category" | null>(
    null
  );
  const [dataFilter, setDataFilter] = useState("Este Mes");
  const [typeFilter, setTypeFilter] = useState("Tipo");
  const [categoryFilter, setCategoryFilter] = useState("Categoria");
  const [searchQuery, setSearchQuery] = useState("");

  // Estados para o drawer
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  // Alternar menus
  const toggleMenu = (menu: "data" | "type" | "category") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  // Buscar transações quando a tela ganhar foco
  useFocusEffect(
    useCallback(() => {
      fetchTransactions();
    }, [fetchTransactions])
  );

  // Refresh control
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  }, [fetchTransactions]);

  // Navegação
  const handleAddTransaction = useCallback(() => {
    navigation.navigate("PrivateStacks", { screen: "Adicionar Transação" });
  }, [navigation]);

  // Manipular pressionamento longo
  const handleLongPress = useCallback((transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setDrawerVisible(true);
  }, []);

  // Ações do drawer
  const goToEdit = useCallback(() => {
    setDrawerVisible(false);
    if (selectedTransaction) {
      navigation.navigate("PrivateStacks", {
        screen: "Editar Transação",
        params: { transaction_id: selectedTransaction.id },
      });
    }
  }, [navigation, selectedTransaction]);

  const handleDelete = useCallback(async () => {
    if (!selectedTransaction) return;

    // Implementar lógica de exclusão aqui
    console.log("Excluir transação:", selectedTransaction.id);
    setDrawerVisible(false);

  }, [selectedTransaction]);

  // Categorias disponíveis
  const categories = useMemo(() => {
    const uniqueCategories = transactions
      .map((t) => t.category_data)
      .filter(
        (cat, index, self) => self.findIndex((c) => c.id === cat.id) === index
      );

    return uniqueCategories;
  }, [transactions]);

  // Filtrar transações
  const filteredTransactions = useMemo(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    return transactions
      .filter((transaction) =>
        transaction.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      )
      .filter((transaction) => {
        if (typeFilter === "Despesa") return transaction.type === 0;
        if (typeFilter === "Receita") return transaction.type === 1;
        return true;
      })
      .filter((transaction) => {
        const txDate = new Date(transaction.created_at);

        switch (dataFilter) {
          case "Este Mes":
            return (
              txDate.getMonth() === currentMonth &&
              txDate.getFullYear() === currentYear
            );

          case "Última Semana":
            const lastWeek = new Date(today);
            lastWeek.setDate(today.getDate() - 7);
            return txDate >= lastWeek && txDate <= today;

          case "Último Mês":
            const lastMonth = new Date(currentYear, currentMonth - 1, 1);
            const endLastMonth = new Date(currentYear, currentMonth, 0);
            return txDate >= lastMonth && txDate <= endLastMonth;

          default:
            return true;
        }
      })
      .filter((transaction) => {
        if (categoryFilter === "Categoria") return true;
        return transaction.category_data.description === categoryFilter;
      })
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  }, [transactions, searchQuery, typeFilter, dataFilter, categoryFilter]);

  // Conteúdo do drawer - SEMPRE retorna um ReactElement válido
  const drawerContent = useMemo((): React.ReactElement => {
    if (!selectedTransaction) {
      return <View />; // Evita erro quando não há transação selecionada
    }

    return (
      <View style={{ flex: 1, padding: 16 }}>
        {/* Header com informações da transação */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
            padding: 12,
            backgroundColor: "#f5f5f5",
            borderRadius: 8,
          }}
        >
          <Icon
            source={selectedTransaction.category_data.icon}
            color={selectedTransaction.category_data.color}
            size={40}
          />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {selectedTransaction.description}
            </Text>
            <Text style={{ color: "#666" }}>
              {formatDate(selectedTransaction.created_at)}
            </Text>
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 18,
                color: selectedTransaction.type === 1 ? "green" : "orange",
                marginTop: 4,
              }}
            >
              {selectedTransaction.type === 1 ? "+" : "-"}{" "}
              {formatCurrency(selectedTransaction.value)}
            </Text>
          </View>
        </View>

        <Divider bold />

        {/* Espaço flexível entre o topo e os botões */}
        <View style={{ flex: 1 }} />

        {/* Opções de ação fixadas no final */}
        <Card style={{ marginTop: 20 }}>
          <Card.Content style={{ marginBottom: 16 }}>
            <Button
              mode="text"
              style={{
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
              contentStyle={{ justifyContent: "flex-start" }}
              onPress={goToEdit}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Icon source="pencil" size={25} color="purple" />
                <Text style={{ color: "purple", marginLeft: 12, fontSize: 16 }}>
                  Editar Transação
                </Text>
              </View>
            </Button>
          </Card.Content>

          <Card.Content>
            <Button
              mode="text"
              style={{
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
              contentStyle={{ justifyContent: "flex-start" }}
              onPress={handleDelete}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Icon source="delete" size={25} color="red" />
                <Text style={{ color: "red", marginLeft: 12, fontSize: 16 }}>
                  Excluir Transação
                </Text>
              </View>
            </Button>
          </Card.Content>
        </Card>
      </View>
    );
  }, [selectedTransaction, goToEdit, handleDelete]);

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
            colors={["#0000ff"]}
            tintColor="#0000ff"
          />
        }
      >
        {/* Cabeçalho */}
        <View style={stylesTabs.section}>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={stylesTabs.title}>Histórico</Text>
          </View>

          {/* Barra de pesquisa */}
          <Searchbar
            placeholder="Buscar transações..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            iconColor="purple"
            style={{
              marginVertical: 10,
              backgroundColor: "#f5f5f5",
            }}
          />

          {/* Filtros */}
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              marginBottom: 10,
              justifyContent: "space-between",
            }}
          >
            <Menu
              visible={openMenu === "data"}
              onDismiss={() => setOpenMenu(null)}
              anchor={
                <Button
                  mode="outlined"
                  onPress={() => toggleMenu("data")}
                  style={{ flex: 1 }}
                  contentStyle={{ justifyContent: "space-between" }}
                  icon="calendar"
                >
                  {dataFilter}
                </Button>
              }
            >
              <Menu.Item
                onPress={() => {
                  setDataFilter("Este Mes");
                  setOpenMenu(null);
                }}
                title="Este Mês"
              />
              <Menu.Item
                onPress={() => {
                  setDataFilter("Última Semana");
                  setOpenMenu(null);
                }}
                title="Última Semana"
              />
              <Menu.Item
                onPress={() => {
                  setDataFilter("Último Mês");
                  setOpenMenu(null);
                }}
                title="Último Mês"
              />
            </Menu>

            <Menu
              visible={openMenu === "type"}
              onDismiss={() => setOpenMenu(null)}
              anchor={
                <Button
                  mode="outlined"
                  onPress={() => toggleMenu("type")}
                  style={{ flex: 1 }}
                  contentStyle={{ justifyContent: "space-between" }}
                  icon="filter"
                >
                  {typeFilter}
                </Button>
              }
            >
              <Menu.Item
                onPress={() => {
                  setTypeFilter("Tipo");
                  setOpenMenu(null);
                }}
                title="Todos"
              />
              <Menu.Item
                onPress={() => {
                  setTypeFilter("Despesa");
                  setOpenMenu(null);
                }}
                title="Despesa"
              />
              <Menu.Item
                onPress={() => {
                  setTypeFilter("Receita");
                  setOpenMenu(null);
                }}
                title="Receita"
              />
            </Menu>

            <Menu
              visible={openMenu === "category"}
              onDismiss={() => setOpenMenu(null)}
              anchor={
                <Button
                  mode="outlined"
                  onPress={() => toggleMenu("category")}
                  style={{ flex: 1 }}
                  contentStyle={{ justifyContent: "space-between" }}
                  icon="tag"
                >
                  {categoryFilter.length > 12
                    ? `${categoryFilter.substring(0, 12)}...`
                    : categoryFilter}
                </Button>
              }
            >
              <Menu.Item
                onPress={() => {
                  setCategoryFilter("Categoria");
                  setOpenMenu(null);
                }}
                title="Todas"
              />
              {categories.map((category) => (
                <Menu.Item
                  key={category.id}
                  onPress={() => {
                    setCategoryFilter(category.description);
                    setOpenMenu(null);
                  }}
                  title={category.description}
                />
              ))}
            </Menu>
          </View>
        </View>

        {/* Lista de Transações */}
        <View style={stylesTabs.section}>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                onLongPress={handleLongPress}
              />
            ))
          ) : (
            <View style={{ alignItems: "center", padding: 40 }}>
              <Icon source="inbox" size={50} color="#ccc" />
              <Text
                style={{
                  textAlign: "center",
                  marginTop: 16,
                  color: "#777",
                  fontSize: 16,
                }}
              >
                Nenhuma transação encontrada
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Botão Flutuante */}
      <View style={stylesTabs.button}>
        <Button
          mode="contained"
          onPress={handleAddTransaction}
          style={stylesTabs.fabButton}
        >
          <Text style={stylesTabs.addButton}>+</Text>
        </Button>
      </View>

      {/* Drawer de Ações */}
      <Portal>
        <BottomDrawer
          visible={drawerVisible}
          onDismiss={() => setDrawerVisible(false)}
        >
          {drawerContent}
        </BottomDrawer>
      </Portal>
    </>
  );
}

// Componente de Card de Transação
interface TransactionCardProps {
  transaction: Transaction;
  onLongPress: (transaction: Transaction) => void;
}

const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  onLongPress,
}) => {
  return (
    <View style={{ marginBottom: 10 }}>
      <Card
        mode="elevated"
        style={{ width: "100%" }}
        onLongPress={() => onLongPress(transaction)}
      >
        <Card.Content style={stylesTabs.cardRecentTransactions}>
          <Icon
            source={transaction.category_data.icon}
            color={transaction.category_data.color}
            size={30}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {transaction.description}
            </Text>
            <Text style={{ color: "#666", fontSize: 14 }}>
              {formatDate(transaction.created_at)}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text
              style={{
                color: transaction.type === 1 ? "green" : "orange",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              {transaction.type === 1 ? "+" : "-"}{" "}
              {formatCurrency(transaction.value)}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: "#666",
                marginTop: 2,
              }}
            >
              {transaction.category_data.description}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </View>
  );
};
