import { font } from "@/constants/theme";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";


const DadosCircle = () => {
    const [valorfluxo, setfluxo] = useState<number>(0);
    useEffect(() => {
        const teste = async () => {
            try {
                const response = await fetch("http://192.168.0.3:80/fluxo")
                const data = await response.text();
                setfluxo(Number(data));
            } catch (e) {
                console.log(e);
            }
        };
        // imediato
        teste();

        const interval = setInterval(() => {
            teste();
        }, 500);

        return () => clearInterval(interval);
    }, [])

    const radius = (300 - 30) / 2;
    const circumference = 2 * Math.PI * radius;
    // const safeProgress = Math.min(progress, 35);
    const maxArc = circumference * 0.35;

    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (maxArc * valorfluxo) / 100;

    // mapiando valor do progress
    // const progressVisual = Math.round((progress / 35) * 100);

    return (
        <View style={{
            alignItems: "center",
            justifyContent: "center"
        }}>
            <Svg width={349} height={257}>
                {/* Gradient */}
                <Defs>
                    <LinearGradient
                        id="grad"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <Stop offset="0%" stopColor="#d9d9d9" />
                        <Stop offset="100%" stopColor="#737373" stopOpacity="0.5" />
                    </LinearGradient>
                </Defs>

                {/* Fundo */}
                <Circle
                    fill="url(#grad)"
                    cx={349 / 2}
                    cy={257 / 2}
                    r={129}
                //   strokeWidth={100}
                />

                {/* Center */}
                <Circle
                    fill="#D9D9D9"
                    cx={349 / 2}
                    cy={257 / 2}
                    r={75}
                //   strokeWidth={100}
                />

                {/* Progresso */}
                <Circle
                    stroke="#4D4D4D"
                    fill="none"
                    cx={349 / 2}
                    cy={257 / 2}
                    r={96}
                    strokeWidth={45}
                    // strokeWidth={strokeWidth}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation="180"
                    origin={`${349 / 2}, ${257 / 2}`}
                />
            </Svg>
            <View style={{
                position: "absolute",
                alignItems: "center"
            }}>
                <Text style={{
                    fontFamily: font.PoppinsSemiBold,
                    fontSize: 20
                }}>{valorfluxo}%</Text>
                <Text style={{
                    fontFamily: font.PoppinsSemiBold,
                    fontSize: 10
                }}>Fluxo</Text>
            </View>
        </View>
    );
};

export default DadosCircle;