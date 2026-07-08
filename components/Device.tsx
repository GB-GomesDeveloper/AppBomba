import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors, font } from "@/constants/theme";

function Device() {

    return (
        // container Main
        <View style={style.mainDevice}>
            <Text style={style.description}>Dispositivos</Text>
            {/* grup */}
            <View style={style.grupDisp}>
                <TouchableOpacity style={style.box}>
                    <Text style={style.TextBox}>Bomba</Text>
                </TouchableOpacity>
                <TouchableOpacity style={style.box}>
                    <Text style={style.TextBox}>Indisponível</Text>
                </TouchableOpacity>
                <TouchableOpacity style={style.box}>
                    <Text style={style.TextBox}>Indisponível</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const style = StyleSheet.create({
    mainDevice: {
        display: "flex",
        gap: 9
    },
    description: {
        color: Colors.normal.text,
        fontFamily: font.PoppinsSemiBold,
        fontSize: 17
    },
    grupDisp: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between"
    },
    box: {
        width: 96.63,
        height: 96.63,
        backgroundColor: "#D9D9D9",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
    },
    TextBox: {
        fontFamily: font.PoppinsSemiBold,
        fontSize: 12,
    }
})

export default Device;