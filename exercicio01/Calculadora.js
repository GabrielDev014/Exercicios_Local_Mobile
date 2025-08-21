import {Text, View, StyleSheet, TouchableOpacity} from 'react-native'
import {useState} from 'react'

const Calculadora = () => {

  var [formula, setFormula] = useState('')
  var [resultado, setResultado] = useState(0)

  const Retorno = item => {
    console.log(item)
    if (item == "=")
    {
      setFormula( resultado )
      var resul = eval(resultado)
      setResultado ( resul )
    }
    else {
      var aux
      aux = resultado
      aux = aux + item
      setResultado(aux)
    }
  }

  return (
    <View style = {estilos.fundo}>
      <View style = {estilos.formula}><Text style = {{color: "white"}}> {formula}</Text></View>
      <View style = {estilos.resultado}><Text style = {{color: "white"}}> {resultado}</Text></View>
      <View style={estilos.linha}>
        <Botao 
          valor = "AC"
          estilo = {[estilos.botao, estilos.cinza]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "+/-"
          estilo = {[estilos.botao, estilos.cinza]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "%"
          estilo = {[estilos.botao, estilos.cinza]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "/"
          estilo = {[estilos.botao, estilos.laranja]} 
          callback = { Retorno }
        />
      </View>
      <View style={estilos.linha}>
        <Botao 
          valor = "7"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "8"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "9"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "*"
          estilo = {[estilos.botao, estilos.laranja]} 
          callback = { Retorno }
        />
      </View>
      <View style={estilos.linha}>
        <Botao 
          valor = "4"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "5"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "6"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "-"
          estilo = {[estilos.botao, estilos.laranja]} 
          callback = { Retorno }
        />
      </View>
      <View style={estilos.linha}>
        <Botao 
          valor = "1"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "2"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "3"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "+"
          estilo = {[estilos.botao, estilos.laranja]} 
          callback = { Retorno }
        />
      </View>
      <View style={estilos.linha}>
        <Botao 
          valor = "( )"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "0"
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = ","
          estilo = {[estilos.botao, estilos.cinzaEscuro]} 
          callback = { Retorno }
        />
        <Botao 
          valor = "="
          estilo = {[estilos.botao, estilos.laranja]} 
          callback = { Retorno }
        />
      </View>
    </View>
  )
}

const Botao = ({valor, estilo, callback}) => {
  const Clicou = () => {
    callback( valor )
  }
  return (
    <View>
      <TouchableOpacity
        style = {estilo}
        onPress =  {() => Clicou()}> <Text style = {{color: 'white'}}>{valor}</Text>
      </TouchableOpacity>
    </View>
  )
}

const estilos = StyleSheet.create(
  {
    fundo: {
      flex: 1,
      backgroundColor: 'white',
      justifyContent: 'flex-end',
      paddingBottom: 20
    },
    formula: {
      flexDirection: 'row',
      marginRight: 10,
      justifyContent: 'flex-end',
      color: 'white',
      fontFamily: 'Arial',
      fontSize: 30,
      marginBottom: 10
    },
    resultado: {
      flexDirection: 'row',
      marginRight: 10,
      justifyContent: 'flex-end',
      color: 'white',
      fontFamily: 'Arial',
      fontSize: 30,
      marginBottom: 10
    },
    botao: {
      flexDirection: 'row',
      width: 74,
      height: 74,
      marginTop: 800,
      backgroundColor: '#808080',
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 5,
      fontFamily: 'Arial',
      fontSize: 20
    },
    linha: {
      flexDirection: 'row',
      padding: 40
    },
    cinza: {
      backgroundColor: '#808080'
    },
    laranja: {
      backgroundColor: 'orange'
    },
    cinzaEscuro: {
      backgroundColor: '#2e2e2e'
    }
  }
)

export default Calculadora
