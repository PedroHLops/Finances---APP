import { Card, Icon, Switch, Text } from "react-native-paper";
import { stylesTabs } from "./styles";
import { ScrollView, View, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Configs() {
    const navigation = useNavigation<any>();
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);

    const locale = "Português (Brasil)";
    const money = "BRL";
    const colorIcon = "colorIcon";

    // Funções de navegação (exemplo)
    const goToProfile = () => navigation.navigate("PrivateStacks" as never, { screen: "Perfil" } as never);
    const goToSecurity = () => navigation.navigate("PrivateStacks" as never, { screen: "Segurança" } as never);
    const openLanguage = () => navigation.navigate("PrivateStacks" as never, { screen: "Segurança" } as never);
    const goToImportExport = () => navigation.navigate("PrivateStacks" as never, { screen: "Segurança" } as never);
    const goToHelp = () => navigation.navigate("PrivateStacks" as never, { screen: "Ajuda" } as never);
    const goToAbout = () => navigation.navigate("PrivateStacks" as never, { screen: "Informações" } as never);

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#fff" }}
            contentContainerStyle={{ paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
        >
            {/* Título */}
            <View style={stylesTabs.section}>
                <View style={{ flexDirection: "row", justifyContent: "center" }}>
                    <Text style={stylesTabs.title}>Ajustes</Text>
                </View>
            </View>

            {/* Conta */}
            <View style={stylesTabs.section}>
                <Text style={stylesTabs.title}>Conta</Text>

                <TouchableOpacity onPress={goToProfile}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="account" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Perfil
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity onPress={goToSecurity}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="shield-outline" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Segurança
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity onPress={goToSecurity}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="add-to-list" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Categorias
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>
            </View>

            {/* Preferências */}
            <View style={stylesTabs.section}>
                <Text style={stylesTabs.title}>Preferências</Text>

                <TouchableOpacity onPress={openLanguage}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="web" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Idioma e Moeda
                                </Text>
                                <Text style={{ fontSize: 14 }}>
                                    {locale}, {money}
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity >
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="bell-outline" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Notificações
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>
            </View>

            {/* Aparência */}
            <View style={stylesTabs.section}>
                <Text style={stylesTabs.title}>Aparência</Text>

                <Card mode="elevated">
                    <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                        <Icon source="moon-waning-crescent" size={30} color={colorIcon} />
                        <View style={{ flex: 1, marginLeft: 10 }}>
                            <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                Modo Escuro
                            </Text>
                        </View>
                        <Switch value={isSwitchOn} onValueChange={onToggleSwitch} color={colorIcon} />
                    </Card.Content>
                </Card>
            </View>

            {/* Dados */}
            <View style={stylesTabs.section}>
                <Text style={stylesTabs.title}>Dados</Text>

                <TouchableOpacity onPress={goToImportExport}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="swap-vertical" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Importar e Exportar
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>
            </View>

            {/* Ajuda */}
            <View style={stylesTabs.section}>
                <Text style={stylesTabs.title}>Ajuda</Text>

                <TouchableOpacity onPress={goToHelp}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="help-box-outline" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Ajuda e Suporte
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity onPress={goToAbout}>
                    <Card mode="elevated">
                        <Card.Content style={stylesTabs.cardIncomeExpenseValues}>
                            <Icon source="information-variant-circle-outline" size={30} color={colorIcon} />
                            <View style={{ flex: 1, marginLeft: 10 }}>
                                <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                                    Sobre o Aplicativo
                                </Text>
                            </View>
                            <Icon source="arrow-right" size={24} color={colorIcon} />
                        </Card.Content>
                    </Card>
                </TouchableOpacity>
            </View>

            {/* Sair da conta */}
            <TouchableOpacity onPress={goToAbout}>
                <Card mode="elevated" style={{ backgroundColor: "#ff5353ff", marginTop: 30 }}>
                    <Card.Content
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 10,
                            paddingVertical: 12,
                        }}
                    >
                        <Icon source="exit-to-app" size={30} color="#fff" />
                        <Text
                            style={{
                                fontWeight: "bold",
                                fontSize: 18,
                                color: "#fff",
                            }}
                        >
                            Sair da Conta
                        </Text>
                    </Card.Content>
                </Card>
            </TouchableOpacity>
        </ScrollView>
    );
}
