import React from "react";
import { View, Text } from "react-native";
import { Icon } from "react-native-paper";

interface EmptyStateProps {
    type: 'transactions' | 'expenses';
}

const EmptyState: React.FC<EmptyStateProps> = ({ type }) => (
    <View style={{ 
        alignItems: "center", 
        justifyContent: "center", 
        padding: 40 
    }}>
        <Icon source="inbox" size={50} color="#ccc" />
        <Text style={{ 
            textAlign: "center", 
            marginTop: 16, 
            color: "#777",
            fontSize: 16 
        }}>
            {type === 'transactions' 
                ? 'Nenhuma transação encontrada' 
                : 'Nenhuma despesa este mês'}
        </Text>
    </View>
);

export default EmptyState;