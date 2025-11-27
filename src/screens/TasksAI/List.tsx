import { windowHeight } from "@/utils";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { audioBTNIcons } from "../../../assets/images";

export function List({
  title,
  handleClick,
  id,
  completed,
  handleTitleChange,
  handleDelete,
}: {
  title: string;
  handleClick: (id: number) => void;
  id: number;
  completed: boolean;
  handleTitleChange: (text: string, id: number) => void;
  handleDelete: (id: number) => void;
}) {
  return (
    <TouchableOpacity
      onLongPress={() => {
        handleDelete(id);
      }}
      delayLongPress={500}
      style={{
        backgroundColor: "rgba(255,255,255,0.2)",
        paddingHorizontal: 25,
        paddingVertical: 10,
        marginVertical: 6,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
      }}
    >
      {/* Check button */}
      <TouchableOpacity onPress={() => handleClick(id)}>
        <View
          style={{
            height: 40,
            width: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "rgba(0,0,0,0.2)",
          }}
        >
          {completed && (
            <Image source={audioBTNIcons.tick} style={styles.audioBtnIcon} />
          )}
        </View>
      </TouchableOpacity>

      {/* Text Input */}
      <TextInput
        style={{
          color: "#000",
          fontSize: 25,
          textDecorationLine: completed ? "line-through" : "none",
          flex: 1,
        }}
        value={title}
        multiline={true}
        onChangeText={(text) => handleTitleChange(text, id)}
        placeholder="Enter task..."
      />

      {/* Delete button */}
      {/* <TouchableOpacity onPress={() => handleDelete(id)}>
        <View
          style={{
            height: 40,
            width: 40,
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(255,0,0,0.2)",
          }}
        >
          <Image
            source={require("../../../assets/images/delete-icon.png")} // Add your delete icon
            style={styles.audioBtnIcon}
          />
        </View>
      </TouchableOpacity> */}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  audioButton: {
    height: windowHeight * 0.07,
    width: windowHeight * 0.07,
    backgroundColor: "#000000",
    borderRadius: windowHeight * 0.035,
    margin: 3,
    position: "absolute",
    left: "50%",
    right: "50%",
    bottom: "-5%",
  },
  audioBtnIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
});
