import { Image } from 'expo-image';
import { Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Link } from 'expo-router';
import Info from '@/components/Info';
import Device from '@/components/Device';
import { useFonts } from "expo-font";
import DadosCircle from '@/components/Dados';
import Control from '@/components/control';

export const font = {
  PoppinsSemiBold: "Poppins"
};

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    Poppins: require("../../assets/fonts/Poppins-SemiBold.ttf")
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={style.Area} >
      {/* Main */}
      <View style={style.Main}>
        <Info />
        <Device />
        <DadosCircle />
        <Control />
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  Area: {
    flex: 1,
    backgroundColor: "#C1C1C1",
  },
  Main: {
    position: "relative",
    alignSelf: "center",
    gap: 30
  },
})