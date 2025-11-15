import React from "react";
import { View } from "react-native";
import { Card, Text, Icon } from "react-native-paper";
import { VictoryPie, VictoryLabel } from "victory-native";
import { formatCurrency } from "../../utils/formatting";
interface PieData {
    x: string;
    y: number;
    fill: string;
    icon: string;
}

interface ExpensePieChartProps {
    data: PieData[];
    expenses: number;
    screenWidth: number;
}

const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ 
    data, 
    expenses, 
    screenWidth 
}) => (
    <Card mode="elevated">
        <Card.Content style={{ alignItems: "center" }}>
            <VictoryPie
                data={data}
                width={screenWidth - 40}
                height={screenWidth / 1.3}
                colorScale={data.map((d) => d.fill)}
                labels={() => null}
                innerRadius={75}
                labelComponent={
                    <VictoryLabel
                        textAnchor="middle"
                        verticalAnchor="middle"
                        x={screenWidth / 2 / 1.1}
                        y={screenWidth / 2.7}
                        text={["Total Gasto", `${formatCurrency(expenses)}`]}
                        style={[
                            { fontSize: 12, fill: "#807e7eff" },
                            { fontSize: 25, fill: "#000", fontWeight: "700" },
                        ]}
                    />
                }
                style={{
                    data: { stroke: "#fff", strokeWidth: 2 },
                }}
            />

            {/* Legenda customizada */}
            <View style={{ width: "100%", marginTop: 16 }}>
                {data.map((value, index) => (
                    <View
                        key={index}
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginBottom: 12,
                            paddingHorizontal: 8,
                        }}
                    >
                        <Icon source={value.icon} size={20} color={value.fill} />
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                flex: 1,
                                marginLeft: 12,
                            }}
                        >
                            <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                                {value.x}
                            </Text>
                            <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                                {formatCurrency(value.y)}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>
        </Card.Content>
    </Card>
);

export default ExpensePieChart;