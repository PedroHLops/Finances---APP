import { useMemo, useState } from "react";
import { stylesTabs } from "./styles";
import { Dimensions, ScrollView, View } from "react-native";
import { Card, Icon, Searchbar, Text } from "react-native-paper";
import { VictoryLabel, VictoryPie } from "victory-native";
import { useNavigation } from "@react-navigation/native";

export default function Investments() {

    const screenWidth = Dimensions.get("window").width;
    const totalInvestments = "150,432.80"
    const navigation = useNavigation<any>()
    const [searchQuery, setSearchQuery] = useState('');
    const Investments = [
        { type: "Ações", description: "Petrobras ", cod: "PETR3",  value: 58230, color: "#4caf50" },
        { type: "Cripto", description: "Bitcoin", cod: "BTC", value: 37608, color: "#a200ffff" },
        { type: "Fundos", description: "Itau Unibanco", cod: "ITUB4", value: 22560, color: "#2196f3" },
        { type: "Fundos", description: "Fundo Kinea", cod: "KINC11", value: 32030, color: "#2196f3" },
    ];

    const filteredInvestments = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return Investments.filter(tx =>
            tx.description.toLowerCase().includes(query) ||
            tx.cod.toLowerCase().includes(query)
        );
    }, [searchQuery, Investments]);


    const grouped = Investments.reduce((acc, item) => {
        if (!acc[item.type]) {
            acc[item.type] = { ...item }; 
        } else {
            acc[item.type].value += item.value; 
        }
        
        return acc;
    }, {} as Record<string, typeof Investments[0]>);

        const dataPie = Object.values(grouped).map(item => ({
            x: item.type,
            y: item.value,
            fill: item.color,
            cod: item.cod,
    }));

    const goToInvestment = (investment: { description: string; cod: string }) => {
        navigation.navigate("PrivateStacks", {
            screen: "DetailsInvestments",
            params: {
                description: investment.description,
                cod: investment.cod,
            },
        });
    };

    
    return (
        <>
            <ScrollView
                    style={{ flex: 1, backgroundColor: "#fff" }}
                    contentContainerStyle={{ paddingBottom: 40 }}
                    showsVerticalScrollIndicator={false}
            >
                <View style={stylesTabs.section}>
                    <View style={{ flexDirection: "row", justifyContent: "center" }}>
                        <Text style={stylesTabs.title}>Meus Investimentos</Text>
                    </View>
                </View>

                <View style={stylesTabs.section}>
                    <View style={stylesTabs.cardBalance}>
                        <Card mode="elevated">
                            <Card.Content>
                                <Text variant="bodyMedium">Valor Total</Text>
                                <Text style={stylesTabs.values}>{totalInvestments}</Text>
                                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                    <Text variant="bodyMedium">Valor Total</Text>
                                    <Text variant="bodyMedium">Valor Total</Text>
                                </View>
                                <VictoryPie
                                    data={dataPie}
                                    width={screenWidth - 40}
                                    height={screenWidth / 1.3}
                                    colorScale={dataPie.map((d) => d.fill)}
                                    labels={() => null} 
                                    innerRadius={75}
                                    style={{
                                         data: { stroke: "#fff", strokeWidth: 1, borderRadius: 20 },
                                    }}
                                />

                                {/* 🔹 Legenda customizada */}
                                <View style={{ width: "100%" }}>
                                    {dataPie.map((value, index) => (
                                        <View
                                            key={index}
                                            style={{
                                                flexDirection: "row",
                                                alignItems: "center",
                                                marginBottom: 10,
                                            }}
                                        >
                                            <View
                                                style={{
                                                height: 16,
                                                borderRadius: 4,
                                                }}
                                            />
                                                <View
                                                    style={{
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                        width: "90%",
                                                        marginBottom: 4,
                                                        marginLeft: 8,
                                                    }}
                                                   >
                                                <Text style={{ fontSize: 14, fontWeight: "bold" }}>{value.x}</Text>
                                                <Text style={{ fontSize: 14, fontWeight: "bold" }}>R$ {value.y}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            </Card.Content>
                        </Card>
                    </View>
                </View>

                <View style={stylesTabs.section}>
                    <View style={{ flexDirection: "row" }}>
                        <Text style={stylesTabs.title}>Meus Ativos</Text>
                    </View>

                    <Searchbar
                        placeholder="Buscar"
                        onChangeText={setSearchQuery}
                        value={searchQuery}
                        iconColor="purple"
                        style={{ marginVertical: 10 }}
                    />

                    <View style={stylesTabs.section}>
                        {filteredInvestments.map(investments => (
                            <View key={investments.cod} style={{ flexDirection: "row", marginBottom: 10, width: "100%" }}>
                            <Card mode="elevated" style={{ width: "100%" }} onPress={() => goToInvestment(investments)}>
                                <Card.Content style={stylesTabs.cardRecentTransactions}>
                                <View>
                                    <Text style={{ fontWeight: "bold" }}>{investments.description}</Text>
                                    <Text>{(investments.cod)}</Text>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}>
                                    <Text style={{
                                        fontWeight: "bold",
                                        textAlign: 'right',
                                        }}>
                                            R$ {investments.value}
                                    </Text>
                                </View>
                                </Card.Content>
                            </Card>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </>
    )
}