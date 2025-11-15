import React, { useState, useEffect, use } from "react";
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
} from "react-native";
import {
  Button,
  Text,
  Menu,
  Icon,
  ActivityIndicator,
} from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import useCategories from "../../../hooks/useCategories";
import { Category } from "../../../hooks/useCategories";
import { stylesTabs } from "../(tabs)/styles";
import CustomSnackbar from "../../../components/snackbar/snackBarck";
import useTransactions from "../../../hooks/useTransactions";

export default function AddTransaction() {
  const route = useRoute<any>();
  const { transaction_id } = route.params;
  const navigation = useNavigation();
  const [selected, setSelected] = useState<1 | 0>(1);
  const [value, setValue] = useState("");
  const [date, setDate] = useState("");
  const [categoria, setCategoria] = useState<Category | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateObject, setDateObject] = useState<Date>(new Date());
  const [submitting, setSubmitting] = useState(false);
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [descricao, setDescricao] = useState("");
  const { transaction, fetchTransactionsById, loading } = useTransactions();
  const { categories, fetchCategories } = useCategories();

  console.log(transaction_id);

  useEffect(() => {
    fetchTransactionsById(transaction_id);
  }, [transaction_id]);

  useEffect(() => {
    fetchCategories();
  }, []);

  console.log(transaction)
  useEffect(() => {
    if (!transaction) return;

    setDescricao(transaction.description);
    setDate(transaction.date);
    setValue(
      transaction.value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })
    );
    setSelected(transaction.type as 0 | 1);
    // Attempt to find the full Category object by id (categories may load after the transaction)
    const foundCategory = categories.find((c) => c.id === transaction.category_id) ?? null;
    setCategoria(foundCategory);
  }, [transaction, categories]);

  // 🔹 Função para formatar o valor como moeda brasileira
  const formatCurrency = (text: string): string => {
    // Remove tudo que não é número
    const numericValue = text.replace(/\D/g, "");

    if (numericValue === "") return "";

    const number = parseInt(numericValue, 10) / 100;

    return number.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    });
  };

  const handleValueChange = (text: string) => {
    const formatted = formatCurrency(text);
    setValue(formatted);
  };

  // 🔹 Alteração da data
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    if (selectedDate) {
      setDateObject(selectedDate);
      const formatted = selectedDate.toLocaleDateString("pt-BR");
      setDate(formatted);
    }
  };

  // 🔹 Validar formulário
  const validateForm = (): boolean => {
    if (!value || value === "R$ 0,00") {
      setMessage("Erro, Por favor, informe o valor da transação.");
      setVisible(true);
      return false;
    }

    if (!categoria) {
      setMessage("Por favor, selecione uma categoria.");
      setVisible(true);
      return false;
    }

    if (!date) {
      setMessage("Por favor, selecione uma data.");
      setVisible(true);
      return false;
    }

    if (!descricao.trim()) {
      setMessage("Por favor, informe uma descrição.");
      setVisible(true);
      return false;
    }

    return true;
  };

  // 🔹 Envio da transação
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        throw new Error("Token de autenticação não encontrado");
      }

      // Converter valor para número
      const numericValue = parseFloat(
        value.replace(/[R$\s.]/g, "").replace(",", ".")
      );

      if (isNaN(numericValue) || numericValue <= 0) {
        throw new Error("Valor da transação inválido");
      }

      const response = await fetch(
        `http://192.168.0.103:8000/api/transactions/${transaction_id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: selected,
            value: numericValue,
            category_id: categoria!.id,
            date: dateObject.toISOString().split("T")[0], // yyyy-mm-dd
            description: descricao.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Erro ao salvar transação");
      }

      setMessage("Sucesso, Transação salva com sucesso!");
      setVisible(true);
      // Limpar formulário
      setValue("");
      setDescricao("");
      setCategoria(null);
      setDate("");
      setDateObject(new Date());
    } catch (err) {
      const errorMessage =
        (err as Error)?.message || "Erro ao salvar transação";
      setMessage(`Erro ${errorMessage}`);
      setVisible(true);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredCategories = categories.filter((cat) => {
    return true; // Por enquanto, mostra todas as categorias
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={{ padding: 20 }}
      showsVerticalScrollIndicator={false}
    >
      {/* 🔹 Toggle Receita / Despesa */}
      <View style={stylesTabs.toggleContainer}>
        <Button
          mode={selected === 1 ? "contained" : "outlined"}
          onPress={() => setSelected(1)}
          style={[
            stylesTabs.toggleButton,
            { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
          ]}
          buttonColor={selected === 1 ? "purple" : undefined}
          textColor={selected === 1 ? "white" : "purple"}
        >
          <Icon
            source="arrow-up"
            size={20}
            color={selected === 1 ? "white" : "purple"}
          />
          Receita
        </Button>

        <Button
          mode={selected === 0 ? "contained" : "outlined"}
          onPress={() => setSelected(0)}
          style={[
            stylesTabs.toggleButton,
            { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
          ]}
          buttonColor={selected === 0 ? "#F44336" : undefined}
          textColor={selected === 0 ? "white" : "#F44336"}
        >
          <Icon
            source="arrow-down"
            size={20}
            color={selected === 0 ? "white" : "#F44336"}
          />
          Despesa
        </Button>
      </View>

      {/* 🔹 Valor */}
      <View style={stylesTabs.inputContainer}>
        <Text style={stylesTabs.label}>
          Valor da {selected === 1 ? "receita" : "despesa"}
        </Text>
        <TextInput
          value={value}
          onChangeText={handleValueChange}
          keyboardType="numeric"
          placeholder="R$ 0,00"
          placeholderTextColor="#999"
          style={stylesTabs.currencyInput}
          editable={!submitting}
        />
      </View>

      {/* 🔹 Categoria */}
      <View style={stylesTabs.inputContainer}>
        <Text style={stylesTabs.label}>Categoria</Text>
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TouchableOpacity
              onPress={() => setMenuVisible(true)}
              style={stylesTabs.selectButton}
              disabled={submitting || loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#666" />
              ) : categoria ? (
                <View style={stylesTabs.selectedCategory}>
                  <Icon
                    source={categoria.icon}
                    size={20}
                    color={categoria.color}
                  />
                  <Text style={stylesTabs.selectedCategoryText}>
                    {categoria.description}
                  </Text>
                </View>
              ) : (
                <Text style={stylesTabs.placeholderText}>
                  Selecione uma categoria
                </Text>
              )}
              <Icon source="menu-down" size={20} color="#666" />
            </TouchableOpacity>
          }
        >
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (
              <Menu.Item
                key={cat.id}
                onPress={() => {
                  setCategoria(cat);
                  setMenuVisible(false);
                }}
                title={cat.description}
                leadingIcon={() => (
                  <Icon source={cat.icon} size={20} color={cat.color} />
                )}
              />
            ))
          ) : (
            <Menu.Item title="Nenhuma categoria encontrada" disabled />
          )}
        </Menu>
      </View>

      {/* 🔹 Data */}
      <View style={stylesTabs.inputContainer}>
        <Text style={stylesTabs.label}>Data</Text>
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={stylesTabs.selectButton}
          disabled={submitting}
        >
          <Text
            style={date ? stylesTabs.selectedText : stylesTabs.placeholderText}
          >
            {date || "Selecione uma data"}
          </Text>
          <Icon source="calendar" size={20} color="#666" />
        </TouchableOpacity>

        {(showDatePicker || Platform.OS === "ios") && (
          <DateTimePicker
            value={dateObject}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
            maximumDate={new Date()}
          />
        )}
      </View>

      {/* 🔹 Descrição */}
      <View style={stylesTabs.inputContainer}>
        <Text style={stylesTabs.label}>Descrição</Text>
        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Ex: Compra no supermercado"
          placeholderTextColor="#999"
          style={stylesTabs.textInput}
          editable={!submitting}
          maxLength={100}
          multiline
        />
        <Text style={stylesTabs.charCount}>
          {descricao.length}/100 caracteres
        </Text>
      </View>

      {/* 🔹 Botão Salvar */}
      <Button
        mode="contained"
        buttonColor={selected === 1 ? "purple" : "#F44336"}
        textColor="white"
        loading={submitting}
        disabled={submitting}
        onPress={handleSubmit}
        style={stylesTabs.submitButton}
        icon="check"
      >
        {submitting ? "Salvando..." : "Salvar Transação"}
      </Button>

      {/* 🔹 Botão Cancelar */}
      <Button
        mode="outlined"
        onPress={() => navigation.goBack()}
        style={stylesTabs.cancelButton}
        disabled={submitting}
      >
        Cancelar
      </Button>
      <CustomSnackbar
        visible={visible}
        message={message}
        onDismiss={() => setVisible(false)}
        error={false}
      />
    </ScrollView>
  );
}
