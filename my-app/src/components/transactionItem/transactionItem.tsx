import React from "react";
import { Card, Icon, Text } from "react-native-paper";
import { Transaction } from "../../hooks/useTransactions";
import { formatCurrency, formatDate } from "../../utils/formatting";
import { stylesTabs } from "../../modules/screens/(tabs)/styles";
import { View } from "react-native";

interface TransactionItemProps {
    transaction: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => (
    <Card mode="elevated" style={{ width: "100%", marginBottom: 8 }}>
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
            <Text
                style={{
                    color: transaction.type === 1 ? "green" : "orange",
                    fontWeight: "bold",
                    fontSize: 16,
                    textAlign: "right",
                }}
            >
                {transaction.type === 1 ? "+" : "-"} {formatCurrency(transaction.value)}
            </Text>
        </Card.Content>
    </Card>
);

export default TransactionItem;