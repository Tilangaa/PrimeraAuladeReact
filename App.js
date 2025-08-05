import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
      <ScrollView>

        <Image source={require("./assets/icon.png")} style={styles.img} ></Image>

        <Text style={styles.textoGrande}>Hello World!</Text>
        <Text style={styles.textoGrande}>texto 1</Text>
        <Text style={styles.textoGrande}>texto 2</Text>
        <Text style={styles.textoGrande}>texto 3</Text>
        <Text style={styles.textoGrande}>texto 4</Text>
        <Text style={styles.textoGrande}>texto 5</Text>
        <Text style={styles.textoGrande}>texto 6</Text>
        <Text style={styles.textoGrande}>texto 7</Text>
        <Text style={styles.textoGrande}>texto 8</Text>
        <Text style={styles.textoGrande}>texto 9</Text>
        <Text style={styles.textoGrande}>texto 10</Text>
        <StatusBar style="auto" />

        <View style={styles.divGrande}>

          <View style={styles.divUm}></View>
          <View style={styles.divDois}></View>
          <View style={styles.divTres}></View>

        </View>

      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  divGrande: {
    display: 'flex',
    flexDirection: 'row',
  },

  divUm: {
    backgroundColor: 'red',
    height: '300',
    flex: 1
  },

  divDois: {
    backgroundColor: 'green',
    height: '300',
    flex: 1
  },

  divTres: {
    backgroundColor: 'blue',
    height: '300',
    flex: 1
  },

  textoGrande: {
    fontSize: 60,
  },

  img: {
    width: 300,
    height: 200,
    resizeMode: 'contain',
  }
});
