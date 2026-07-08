import { font } from "@/constants/theme";
import { Image, StyleSheet, Text, View } from "react-native";

function Info() {
    return (
        // container Main
        <View style={style.sectionInfo}>
            {/* group */}
            <View>
                <Text style={style.textSmart}>Smart App</Text>
            </View>
            <View>
                {/* <Image source={require("")}/> */}
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    sectionInfo: {
        width: 349,
        height: "auto",
        padding: 64,
        backgroundColor: "#D9D9D9",
        borderRadius: 20,
    }, 
    textSmart: {
        fontFamily: font.PoppinsSemiBold,
        fontSize: 23
    }

})

export default Info;