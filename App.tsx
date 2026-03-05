import { useRef } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TrueSheet } from "@lodev09/react-native-true-sheet";

export default function App() {
  const sheetRef = useRef<TrueSheet>(null);

  return (
    <View style={styles.container}>
      <Button
        title="Open Sheet"
        onPress={() => sheetRef.current?.present()}
      />

      <TrueSheet
        ref={sheetRef}
        scrollable
        dismissible
        detents={[0.95]}
      >
        <ScrollView
          nestedScrollEnabled
          contentContainerStyle={styles.scrollContent}
        >
          {Array.from({ length: 50 }, (_, i) => (
            <View key={i} style={styles.item}>
              <Text style={styles.itemText}>Item {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    padding: 16,
  },
  item: {
    padding: 20,
    marginBottom: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  itemText: {
    fontSize: 16,
  },
});
