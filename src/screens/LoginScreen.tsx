import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';


export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Validación de correo idéntica a tu versión Web
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isFormValid = email.length > 0 && password.length > 0 && validateEmail(email);

  const handleLogin = () => {
    if (isFormValid) {
      console.log('Iniciando sesión...', { email, password });
      // Aquí irá tu fetch a la API de Vercel
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 justify-center px-8 bg-sarah-bg dark:bg-sarah-darkBg"
    >
      <View className="mb-12 items-center">
        <Text className="text-5xl font-black text-sarah-accent dark:text-sarah-darkAccent mb-2">
          Sarah
        </Text>
        <Text className="text-sarah-textMuted dark:text-sarah-darkTextMuted font-medium text-lg">
          Ingresa para continuar con tu tratamiento
        </Text>
      </View>

      <View className="space-y-4">
        {/* Input de Correo */}
        <View>
          <Text className="text-sarah-text dark:text-sarah-darkText mb-2 font-semibold ml-1">
            Correo Electrónico
          </Text>
          <TextInput
            className="w-full bg-white dark:bg-sarah-darkSecondary border border-sarah-secondary dark:border-sarah-darkSecondary rounded-2xl px-5 py-4 text-sarah-text dark:text-sarah-darkText shadow-sm"
            placeholder="tu@correo.com"
            placeholderTextColor="#90a1b2"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          {email.length > 0 && !validateEmail(email) && (
            <Text className="text-red-500 text-xs mt-1 ml-2">Formato de correo inválido</Text>
          )}
        </View>

        {/* Input de Contraseña */}
        <View className="mb-8">
          <Text className="text-sarah-text dark:text-sarah-darkText mb-2 font-semibold ml-1">
            Contraseña
          </Text>
          <TextInput
            className="w-full bg-white dark:bg-sarah-darkSecondary border border-sarah-secondary dark:border-sarah-darkSecondary rounded-2xl px-5 py-4 text-sarah-text dark:text-sarah-darkText shadow-sm"
            placeholder="Tu contraseña"
            placeholderTextColor="#90a1b2"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <TouchableOpacity className="mt-6">
          <Text className="text-sarah-accent dark:text-sarah-darkAccent text-center font-semibold">
            ¿Olvidaste tu contraseña?
          </Text>
        </TouchableOpacity>
        {/* Botón Ingresar con lógica de habilitado/deshabilitado */}
        <TouchableOpacity 
          onPress={handleLogin}
          disabled={!isFormValid}
          className={`w-full py-5 rounded-2xl shadow-lg ${
            isFormValid ? 'bg-sarah-accent active:bg-sarah-hover' : 'bg-gray-400 opacity-50'
          }`}
        >
          <Text className="text-white text-center font-bold text-xl">
            Ingresar
          </Text>
        </TouchableOpacity>
        
        
      </View>
      
      <View className="mb-12 items-center">
        <Text className="text-sarah-textMuted dark:text-sarah-darkTextMuted text-center font-small">
          Tus datos están protegidos bajo las normas de privacidad médica
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}