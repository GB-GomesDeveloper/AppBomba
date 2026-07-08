import { useEffect, useRef, useState } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

function Control() {


    const [Powerstatus, PowersetStatus] = useState<boolean>(false);
    const [Autostatus, AutosetStatus] = useState<boolean>(false);
    const [infoPower, setInfoPower] = useState("Desligada");
    const [infoAuto, setInfoAuto] = useState("Auto Desligado");
    const [loaded, setLoaded] = useState(false);

    // Carrega ao abrir o app
    useEffect(() => {
        const loadData = async () => {
            try {
                const savedAutoStatus = await AsyncStorage.getItem('Autostatus');
                const savedPowerStatus = await AsyncStorage.getItem('Powerstatus');

                const savedAuto = await AsyncStorage.getItem('infoAuto');
                const savedPower = await AsyncStorage.getItem('infoPower');

                if (savedAutoStatus !== null) {
                    AutosetStatus(JSON.parse(savedAutoStatus));
                }

                if (savedPowerStatus !== null) {
                    PowersetStatus(JSON.parse(savedPowerStatus));
                }

                if (savedAuto !== null) {
                    setInfoAuto(savedAuto);
                }

                if (savedPower !== null) {
                    setInfoPower(savedPower);
                }

                setLoaded(true);

            } catch (error) {
                console.log(error);
            }
        };

        loadData();
    }, []);

    // Salva somente após carregar
    useEffect(() => {
        if (loaded) {
            AsyncStorage.setItem(
                'Autostatus',
                JSON.stringify(Autostatus)
            );
        }
    }, [Autostatus, loaded]);

    useEffect(() => {
        if (loaded) {
            AsyncStorage.setItem(
                'Powerstatus',
                JSON.stringify(Powerstatus)
            );
        }
    }, [Powerstatus, loaded]);

    useEffect(() => {
        if (loaded) {
            AsyncStorage.setItem('infoAuto', infoAuto);
        }
    }, [infoAuto, loaded]);

    useEffect(() => {
        if (loaded) {
            AsyncStorage.setItem('infoPower', infoPower);
        }
    }, [infoPower, loaded]);
// 

// event
    const PowerBomba = () => {
        if (Powerstatus) {
            Alert.alert(
                'Atenção',
                'A bomba será desligada.',
                [
                    {
                        text: 'Desligar',
                        onPress: async () => {
                            try {
                                PowersetStatus(false);
                                AutosetStatus(false);
                                setInfoAuto("Auto Desligado")
                                setInfoPower("Desligada")
                                Alert.alert('Desligado com sucesso !')
                                await fetch("http://192.168.0.3:80/off")
                            } catch (e) {
                                return e;
                            }
                        },
                        style: "destructive",
                    },
                ],
            );
        } else {
            Alert.alert(
                'Atenção',
                'A bomba será Ligada.',
                [
                    {
                        text: 'Ligar',
                        onPress: async () => {
                            try {
                                PowersetStatus(true);
                                AutosetStatus(false);
                                setInfoAuto("Auto Desligado")
                                setInfoPower("Ligada")
                                Alert.alert('Ligada com sucesso !')
                                await fetch("http://192.168.0.3:80/on")
                            } catch (e) {
                                return e;
                            }
                        },
                        style: "destructive",
                    },
                ],
            );
        }
    };

    const AutoBomba = () => {
        if (Autostatus) {
            Alert.alert(
                'Atenção',
                'O Automático será desligado.',
                [
                    {
                        text: 'Desligar',
                        onPress: async () => {
                            try {
                                AutosetStatus(false);
                                setInfoAuto("Auto Desligado")
                                Alert.alert('Desligado com sucesso !')
                                await fetch("http://192.168.0.3:80/autoOff")
                            } catch (e) {
                                return e;
                            }
                        },
                        style: "destructive",
                    },
                ],
            );
        } else {
            Alert.alert(
                'Atenção',
                'O Automático será ligado.',
                [
                    {
                        text: 'Ligar',
                        onPress: async () => {
                            try {
                                AutosetStatus(true);
                                setInfoAuto("Auto Ligado")
                                Alert.alert('Ligada com sucesso !')
                                await fetch("http://192.168.0.3:80/autoOn")
                            } catch (e) {
                                return e;
                            }
                        },
                        style: "destructive",
                    },
                ],
            );
        }
    };


    return (
        // container
        <View style={style.containerControl} >
            {/* power */}
            <TouchableOpacity style={{ alignItems: "center" }} onPress={PowerBomba}>
                <Image source={require("../assets/images/power.png")} />
                <Text >{infoPower}</Text>
            </TouchableOpacity>


            {/* Auto */}
            <TouchableOpacity style={{ alignItems: "center" }} onPress={AutoBomba}>
                <Image source={require("../assets/images/auto.png")} />
                <Text>{infoAuto}</Text>
            </TouchableOpacity>


        </View>
    )
}

const style = StyleSheet.create({
    containerControl: {
        height: 0,
        alignSelf: "center",
        // display: "flex",
        flexWrap: "wrap",
        // justifyContent: "space-between",
        gap: 70
    },
    images: {
        width: 58.72,
        height: 57.86
    },
})

export default Control;