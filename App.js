import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Header from './src/components/headers';
import Botao from './src/components/Botao';

export default function App() {

  // Declaração da constante de reatividade "int" iniciando em zero.
  const [contar, setContar] = useState(0);

  return (
    // Componente "View" similar a tag "div" do HTML, funcionando como um container
    <View style={styles.container}>

      <Header valor = {contar} />  
      {/* sempre que precisar passar alguma variavel, constante para dentro do container  fazemos isso acima */}

    <Botao valor={contar} func={setContar} operacao ="incrementar" />
    {contar > 0 && <Botao valor={contar} func={setContar} operacao ="decrementar" />}


{/*       { contar != 0 &&(
        <TouchableOpacity
          style={[styles.btn, styles.btnSubtrair]}
          onPress={ () => setContar(contar - 1)}
          
        >
          <Text style={styles.btnTexto}>Subtrair</Text>
        </TouchableOpacity>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  // Estilização da tela do APP
  container: {
    flex: 1,
    marginTop: 50,
    marginBottom: 50,
    alignItems: 'center',
    backgroundColor: 'lightgray'
  },

  // Estilização padrão dos botões
  btn: {
    width: 200,
    alignItems: 'center',
    padding: 10,
    borderWidth: 2,
    borderRadius: 20,
    margin: 10
  },
  // Estilização do botão de incrementar
  btnSomar: {
    backgroundColor: '#08c7e99b',
    borderColor: 'white',
  },
  // Estilização do botão de decrementar
  btnSubtrair: {
    backgroundColor: '#e908089b',
    borderColor: 'black',
  },

  btnTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  }
});