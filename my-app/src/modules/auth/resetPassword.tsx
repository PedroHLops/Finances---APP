import { useState } from 'react';
import { View } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';

export default function ResetPassword({ route, navigation }: any) {
  const { token, email } = route.params;
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleReset = async () => {
        try {
            const res = await fetch('https://api.seusite.com/reset-password', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                email,
                token,
                password,
                password_confirmation: passwordConfirm,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || 'Erro ao redefinir senha');
            }

            setMessage(data?.message || 'Senha redefinida com sucesso');
            // redirecionar para login
            navigation.navigate('Login');
            } catch (err) {
            setMessage((err as any)?.message || 'Erro ao redefinir senha');
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <TextInput label="Nova senha" secureTextEntry value={password} onChangeText={setPassword} />

            <TextInput label="Confirmar senha" secureTextEntry value={passwordConfirm} onChangeText={setPasswordConfirm} />

            <Button mode="contained" onPress={handleReset}>Redefinir senha</Button>

            {message ? <Text>{message}</Text> : null}
        </View>
    );
    }
