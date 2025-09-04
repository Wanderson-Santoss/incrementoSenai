import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';



export default function Botao({valor, func, operacao }) {

    function acao(op) {
        if (op == "incrementar"){
            func(valor + 1);
        }
        else{
            func(valor - 1)
        }
    }

    return (
        <View>
            <TouchableOpacity
                style={[styles.btn, operacao == "incrementar" ? styles.btnSomar : styles.btnSubtrair]}
                onPress={() => acao(operacao)}
            >
                <Text style={styles.btnTexto}>operacao</Text>
            </TouchableOpacity>
            {/* {valor != 0 && (
                <TouchableOpacity
                    style={[styles.btn, styles.btnSubtrair]}
                    onPress={() => func(valor - 1)}

                >
                    <Text style={styles.btnTexto}>Subtrair</Text>
                </TouchableOpacity>
            )} */}
        </View>
    );
}

const styles = StyleSheet.create({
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

    btnTexto: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
    },

    // Estilização do botão de decrementar
    btnSubtrair: {
        backgroundColor: '#e908089b',
        borderColor: 'black',
  },
})