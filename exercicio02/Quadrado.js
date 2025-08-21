import {View, Text, StyleSheet} from 'react-native'

const Quadrado = () => {
  return (
    <View style = {estilos.fundo}>
      <Caixa 
        estilo = {estilos.blue}
        nome="AZUL" 
      />
      <Caixa 
        estilo = {estilos.red}
        nome="VERMELHO" 
      />
      <Caixa 
        estilo = {estilos.yellow}
        nome="AMARELO" 
      />
    </View>
  )
}

const Caixa = ({ estilo, nome }) => {
  return (
    <View style = {estilo}>
      { nome }
    </View>
  )
}

const estilos = StyleSheet.create(
  {
    fundo: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: 'green',
      color: 'white',
      justifyContent: 'space-around',
      alignItems: 'center'
    },
    blue: {
      width: 100,
      height: 100,
      backgroundColor: 'blue'
    },
    red: {
      width: 100,
      height: 100,
      backgroundColor: 'red',
    },
    yellow: {
      width: 100,
      height: 100,
      backgroundColor: 'yellow'
    }
  }
)

export default Quadrado
