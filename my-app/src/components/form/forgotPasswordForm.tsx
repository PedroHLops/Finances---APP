import { Image, View } from "react-native";
import { styles } from "./styles";
import { globalStyles } from "../../global/styles";
import LogoImage from "../../assets/logo.png";
import { Button, Text, TextInput } from "react-native-paper";
import { useState } from "react";
import CustomSnackbar from "../snackbar/snackBarck";
import { useNavigation } from "@react-navigation/native";

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [securePassword, setSecurePassword] = useState(true);
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const navigation = useNavigation();

    const handleSubmit = async () => {

        setError(false);
        setVisible(false);
        setMessage("");
        setLoading(true);

        if (!email) {
            setError(true);
            setMessage("Por favor, insira seu email.");
            setVisible(true);
            setLoading(false);
            return;
        }

       try {
             const response = await fetch(`http://192.168.0.103:8000/api/forgotPassword`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();
            if (!response.ok) {
                setError(true);
                setMessage(data.message || "Erro ao enviar email de recuperação");
            } else {
                setError(false);
                setMessage("Email de recuperação enviado com sucesso!");
            }
        } catch (error) {
            setError(true);
            setMessage("Erro de rede. Tente novamente mais tarde." + error);
        } finally {
            setVisible(true);
            setLoading(false);
        }
    };

    const handleLogin = () => {
        navigation.goBack();

    };


    return (
        <View style={styles.container}>
            {/* 🔹 Logo */}
            <View style={styles.logoContainer}>
                <Image
                    source={LogoImage}
                    style={{ width: 120, height: 120, resizeMode: "contain" }}
                />
            </View>

            <Text 
                variant="titleLarge">
                Recovery Password
            </Text>
            <View style={styles.subtitleContainer}>
                <Text variant="labelSmall">
                    Recover your password by entering your registered email address.
                </Text>
            </View>

            {/* 🔹 Formulário */}
            <View style={styles.formContainer}>
                <TextInput
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    mode="outlined"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    error={error && !email}
                />

                {/* 🔹 Botões */}
                <View>
                    <Button
                        mode="contained"
                        onPress={handleSubmit}
                        style={[styles.button, { borderRadius: 6 }]} 
                        disabled={loading}
                        loading={loading} 
                    >
                        Send
                    </Button>

                    <Button
                        mode="text"
                        onPress={handleLogin}
                        style={{ alignSelf: "center" }}
                        disabled={loading}
                    >
                        Back to Login
                    </Button>
                </View>
            </View>

            {/* 🔹 Rodapé */}
            <View style={globalStyles.footer}>
                <Text style={globalStyles.footerText}>App version 0.0.1</Text>
            </View>

            {/* 🔹 Snackbar */}
            <CustomSnackbar
                visible={visible}
                message={message}
                onDismiss={() => setVisible(false)}
                error={error}
            />
        </View>
    );
}
