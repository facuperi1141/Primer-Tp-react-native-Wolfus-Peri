import React, { useState } from 'react';
import {
  View,
 Text,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';

import { styles } from './styles/style';

export default function App() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mensaje, setMensaje] = useState('');

  const login = () => {
    if (usuario === 'tatoFacu' && contrasena === '26062011') {
      setMensaje('Inicio de sesión correcto');
    } else {
      setMensaje('Usuario o contraseña incorrectos');
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>
          Login App (Cardoso, Facundo)
        </Text>
      </View>

      <Image
      source={require('./assets/images.png')}
      style={styles.logo}
      />

      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={usuario}
        onChangeText={setUsuario}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={contrasena}
        onChangeText={setContrasena}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>INGRESAR</Text>
      </TouchableOpacity>

      <Text style={styles.link}>¿Olvidaste la clave?</Text>

      <Text style={styles.link}>Crear Cuenta</Text>

      <Text style={styles.message}>{mensaje}</Text>

    </View>
  );
}