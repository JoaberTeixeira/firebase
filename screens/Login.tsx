import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput} from 'react-native';

import { auth } from '../firebase';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const[email, setEmail] = useState('');
  const[senha, setSenha] = useState('');

  const navigation = useNavigation();

  const logar = () => {
    auth
    .signInWithEmailAndPassword(email,senha)
    .then(userCredentials => {
      console.log('Logado como: ', userCredentials.user.email)
      navigation.replace("Home")
    })
    .catch(erro => alert(erro.message))
  }

  return (
    <View style={styles.container}>
      <Text>Login de usuario</Text>
      <TextInput
        placeholder='Email'
        onChangeText={email => setEmail(email)}
      />

      <TextInput
        placeholder='Senha'
        onChangeText={senha => setSenha(senha)}
      />

      <Button title='Entrar' onPress={logar}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
