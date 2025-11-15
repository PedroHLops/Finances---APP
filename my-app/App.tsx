import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import AppRoutes from './src/routes';


export default function App() {
    return (
        <SafeAreaProvider>
            <PaperProvider>
                <AppRoutes/>
            </PaperProvider>
        </SafeAreaProvider>
  );
}
