import { View } from "react-native";
import { stylesTabs } from "../../modules/screens/(tabs)/styles";
import { Text } from "react-native-paper";

export default function SkeletonHome() {
    return (
      <View style={stylesTabs.loadingContainer}>
        <Text>Carregando...</Text>
      </View>
    );
}