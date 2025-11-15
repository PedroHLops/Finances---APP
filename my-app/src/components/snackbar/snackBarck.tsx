import { Snackbar, Text } from "react-native-paper";

interface CustomSnackbarProps {
    visible: boolean;
    message: string;
    onDismiss: () => void;
    error: boolean;
}

export default function CustomSnackbar({ visible, message, onDismiss, error }: CustomSnackbarProps) {
    return (
        <Snackbar
            visible={visible}
            onDismiss={onDismiss}
            duration={3000} // tempo em ms
            style={{ backgroundColor: "#141414ff" }}
        >
            <Text style={{color: '#fff'}}>{message}</Text> 
        </Snackbar>
    );
}
