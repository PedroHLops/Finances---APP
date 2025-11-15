import { useLayoutEffect } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import { View, Text } from "react-native";

export default function DetailsInvestments() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { description, cod } = route.params;

    useLayoutEffect(() => {
        navigation.setOptions({ title: `${description} (${cod})` });
    }, [navigation, description, cod]);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>{description} ({cod})</Text>
        </View>
    );
}
