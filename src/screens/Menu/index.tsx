import { resetTasksData } from "@/utils";
import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Language = "en" | "ar";

export default function MenuScreen({ navigation }: any) {
  const [submenu, setSubmenu] = useState<null | "faceId" | "language">(null);
  const [language, setLanguage] = useState<Language>("en");
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);

  const handleDeleteAll = async () => {
    Alert.alert(
      "Confirmation",
      "Are you sure?",
      [
        {
          text: "No",
          onPress: () => console.log("Cancelled"),
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            await resetTasksData();
          },
          style: "destructive",
        },
      ],
      { cancelable: true }
    );
  };

  const renderTopContent = () => {
    switch (submenu) {
      case "faceId":
        return (
          <View style={styles.submenuContainer}>
            <View style={styles.optionRow}>
              <Text style={styles.menuText}>Enable Face ID</Text>
              <Switch
                value={faceIdEnabled}
                onValueChange={setFaceIdEnabled}
                trackColor={{ false: "#767577", true: "#9BA1A6" }}
                thumbColor={faceIdEnabled ? "#0a7ea4" : "#f4f3f4"}
              />
            </View>
          </View>
        );
      case "language":
        return (
          <View style={styles.submenuContainer}>
            <Text style={styles.submenuTitle}>Choose Language</Text>
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => setLanguage("en")}
            >
              <Text style={styles.menuText}>English</Text>
              {language === "en" && (
                <Ionicons name="checkmark" size={24} color="#fff" />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => setLanguage("ar")}
            >
              <Text style={styles.menuText}>Arabic</Text>
              {language === "ar" && (
                <Ionicons name="checkmark" size={24} color="#fff" />
              )}
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Cross Icon */}
      <TouchableOpacity
        style={styles.crossButton}
        onPress={() => router.back()}
      >
        <Feather name="x" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Dynamic Top Content */}
      {renderTopContent()}

      {/* Spacer */}
      <View style={{ flex: 1 }} />

      {/* Menu Items at Bottom */}
      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => setSubmenu("faceId")}
        >
          <Feather name="lock" size={24} color="#fff" />
          <Text style={styles.menuText}>Set Face ID</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => setSubmenu("language")}
        >
          <MaterialIcons name="language" size={24} color="#fff" />
          <Text style={styles.menuText}>Choose Language</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleDeleteAll}>
          <AntDesign name="delete" size={24} color="#fff" />
          <Text style={styles.menuText}>Delete All Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="help-outline" size={24} color="#fff" />
          <Text style={styles.menuText}>Help</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D0D0D",
  },
  crossButton: {
    alignSelf: "flex-start",
    padding: 8,
    marginTop: 40,
  },
  menuContainer: {
    paddingBottom: 30,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  menuText: {
    fontSize: 16,
    color: "#fff",
    marginLeft: 15,
  },
  submenuContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
  },
  submenuTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
  },
  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
});
