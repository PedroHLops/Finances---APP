// styles.js
import { StyleSheet } from "react-native";

export const stylesTabs = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 30,
    },
    section: {
        marginTop: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        alignItems: "center",
        marginBottom: 10,
    },
    cardBalance: {
        marginBottom: 20,
    },
    cardIncomeExpense: {
        gap: 10,
    },
    cardIncomeExpenseValues: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    cardRecentTransactions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
    },
    values: {
        fontWeight: "bold",
        fontSize: 40,
        color: "purple"
    },
    button: {
        backgroundColor: "purple",
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: 20,
        right: 20,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    addButton: {
        color: "white",
        fontSize: 45,
        marginTop: -4
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    errorContainer: {
        backgroundColor: '#ffebee',
        padding: 12,
        margin: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#f44336'
    },
    errorText: {
        color: '#c62828',
        fontSize: 14
    },
    fabButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'purple',
    },
     toggleContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 30,
    },
    toggleButton: {
        flex: 1,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
        color: "#333",
    },
    currencyInput: {
        borderRadius: 12,
        padding: 16,
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        backgroundColor: "#f8f9fa",
        borderWidth: 1,
        borderColor: "#e9ecef",
        color: "#333",
    },
    selectButton: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        padding: 16,
        backgroundColor: "#f8f9fa",
    },
    selectedCategory: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    selectedCategoryText: {
        fontSize: 16,
        marginLeft: 8,
        color: "#333",
    },
    selectedText: {
        fontSize: 16,
        color: "#333",
    },
    placeholderText: {
        fontSize: 16,
        color: "#999",
    },
    textInput: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        backgroundColor: "#f8f9fa",
        color: "#333",
        minHeight: 50,
        textAlignVertical: 'top',
    },
    charCount: {
        fontSize: 12,
        color: "#666",
        textAlign: "right",
        marginTop: 4,
    },
    submitButton: {
        marginTop: 10,
        paddingVertical: 8,
        borderRadius: 12,
    },
    cancelButton: {
        marginTop: 12,
        borderRadius: 12,
    },


});
