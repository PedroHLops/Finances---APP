import { View } from "react-native";
import { styles } from "./styles";
import BottomDrawer from "../../components/modal/modal";
import { useState } from "react";
import { Text } from "react-native-paper";

export default function Layout({ children }: { children: React.ReactNode }) {

    const [visible, setVisible] = useState(false);
    return (
        <>
            <View style={styles.container}>
                {children}
                <BottomDrawer
                    visible={visible}
                    onDismiss={() => setVisible(false)}
                    children={<View>{children}</View>}
                />
                
            </View>
            
        </>
    );
}