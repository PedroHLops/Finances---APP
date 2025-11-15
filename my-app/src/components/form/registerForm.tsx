import { Image, View } from "react-native";
import { styles } from "./styles";
import { globalStyles } from "../../global/styles";
import LogoImage from "../../assets/logo.png";
import { Button, Text, TextInput } from "react-native-paper";
import { useState } from "react";
import CustomSnackbar from "../snackbar/snackBarck";
import { useNavigation } from "@react-navigation/native";

export default function RegisterForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [securePassword, setSecurePassword] = useState(true);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const navigation = useNavigation();

    const handleRegister = async () => {
        setError(false);
        setVisible(false);
        setMessage("");
        setLoading(true);

        if (!name || !email || !password || !confirmPassword) {
            setError(true);
            setMessage("Por favor, preencha todos os campos.");
            setVisible(true);
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setError(true);
            setMessage("As senhas não coincidem.");
            setVisible(true);
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`http://192.168.0.103:8000/api/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                // se a API retornar erro
                setError(true);
                setMessage(data.message || "Erro ao registrar usuário");
            } else {
                setError(false);
                setMessage("Usuário registrado com sucesso! Verifique seu email para ativar a conta.");
            }
        } catch (err) {
            console.log("Erro de conexão:", err);
            setError(true);
            setMessage(`Erro de conexão: ${err}`);
        } finally {
            setVisible(true);
            setLoading(false);
        }
    };

    const handlogin = () => {
        navigation.goBack();
    }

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
                {/* 🔹 CAMPO NAME ADICIONADO */}
                <TextInput
                    label="Nome completo"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    autoCapitalize="words"
                    error={error && !name}
                />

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
                    label="Senha"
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

                <TextInput
                    label="Confirmar Senha"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    mode="outlined"
                    secureTextEntry={securePassword}
                    right={
                        <TextInput.Icon
                            icon={securePassword ? "eye-off" : "eye"}
                            onPress={() => setSecurePassword(!securePassword)}
                        />
                    }
                    error={error && !confirmPassword}
                />

                {/* 🔹 Botões */}

                <View>
                    <Button
                        mode="contained"
                        onPress={handleRegister}
                        style={[styles.button, { borderRadius: 6 }]} 
                        disabled={loading}
                        loading={loading} 
                    >
                        Cadastrar
                    </Button>

                    <Button
                        mode="text"
                        onPress={handlogin}
                        style={{ alignSelf: "center" }}
                        disabled={loading}
                    >
                        Já tem uma conta? Login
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