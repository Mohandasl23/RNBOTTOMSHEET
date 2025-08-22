import { View } from "react-native"

import { styles } from "./styles"
import { Sheet } from "../components/Sheet"

export function Home() {
    return <View style={styles.container}>
        <Sheet />
    </View>
}
