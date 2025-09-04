import React from 'react';
import { StyleSheet, Text,} from 'react-native';
import { View } from 'react-native-web';

export default function Header({valor}) {


    const titulo = "Prática: Incremento";
    return (
        <View>
            <Text style={styles.titulo}>{ titulo }</Text>
            <Text style={styles.subtitulo}>Contagem atual: {valor}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    // Estilização do título do APP
    titulo: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'black',
    textDecorationLine: 'underline',
    marginTop: 15,
  },

  // Estilização do subtítulo do APP
  subtitulo: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    marginTop: 15,
    marginBottom: 30
  },
  
});