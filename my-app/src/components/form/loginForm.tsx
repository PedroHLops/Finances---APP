import { Image, View } from "react-native";
import { styles } from "./styles";
import { globalStyles } from "../../global/styles";
import LogoImage from "../../assets/logo.png";
import { Button, Text, TextInput } from "react-native-paper";
import { useState } from "react";
import CustomSnackbar from "../snackbar/snackBarck";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [securePassword, setSecurePassword] = useState(true);
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const navigation = useNavigation<any>();

    const handleLogin = async () => {
        setError(false);
        setVisible(false);
        setMessage("");
        setLoading(true);

        if (!email || !password) {
            setError(true);
            setMessage("Please fill in all fields.");
            setVisible(true);
            setLoading(false);
            return;
        }

        try {
            // 🔹 Usa a variável do .env aqui
            const response = await fetch(`http://192.168.0.103:8000/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(true);
                setMessage(data.message || "Erro ao fazer login");
            } else {
                setError(false);
                setMessage("Login realizado com sucesso!");

                await AsyncStorage.setItem("token", data.token);
                await AsyncStorage.setItem("email", data.user.email);
                await AsyncStorage.setItem("id", data.user.id.toString());
                await AsyncStorage.setItem("name", data.user.name);

                navigation.navigate("PrivateTabs", {
                    screen: "Home",
                });
            }
        } catch (error) {
            setError(true);
            setMessage("Erro de rede. Tente novamente mais tarde." + error);
        } finally {
            setVisible(true);
            setLoading(false);
        }
    };

    const handleRegister = () => {
        navigation.navigate("Register");
    };

    const handleForgotPassword = () => {
        navigation.navigate("ForgotPassword");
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

                <TextInput
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    mode="outlined"
                    secureTextEntry={securePassword}
                    right={
                        <TextInput.Icon
                            icon={securePassword ? "eye-off" : "eye"}
                            onPress={() => setSecurePassword(!securePassword)}
                        />
                    }
                    error={error && !password}
                />

                {/* 🔹 Botões */}
                <View>
                    <Button
                        mode="text"
                        onPress={handleForgotPassword}
                        style={{ alignSelf: "flex-end" }}
                        disabled={loading}
                    >
                        Forgot Password?
                    </Button>

                    <Button
                        mode="contained"
                        onPress={handleLogin}
                        style={[styles.button, { borderRadius: 6 }]}
                        disabled={loading}
                        loading={loading}
                    >
                        Login
                    </Button>

                    <Button
                        mode="outlined"
                        onPress={handleRegister}
                        style={[styles.button, { borderRadius: 6 }]}
                        disabled={loading}
                    >
                        Register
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
