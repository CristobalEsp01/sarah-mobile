import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import LoginScreen from './src/screens/LoginScreen';
import "nativewind";
import { NativeWindStyleSheet} from 'nativewind';

NativeWindStyleSheet.setOutput({
  default: "native",
});

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-sarah-bg dark:bg-sarah-darkBg">
        <StatusBar style="auto" />
        <LoginScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}