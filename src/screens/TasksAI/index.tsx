import { handleAudioToText, scheduleExtact } from "@/api";
import LottieAnimation from "@/components/LottieAnimation";
import { TextContainer } from "@/components/TextContainer";
import {
  initUser,
  isFreshStart,
  loadData,
  saveData,
  windowHeight,
  windowWidth,
} from "@/utils";
import { FlashList } from "@shopify/flash-list";
import * as Crypto from "expo-crypto";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { images } from "../../../assets/images";
import { List } from "./List";
import { AudioRecorder } from "./Recorder";
interface Task {
  id: number;
  name: string;
  completed: boolean;
}

export default function TasksAI() {
  const [loader, setLoader] = useState(false);
  const [tasks, setAllTasks] = useState<Task[]>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const load = async () => {
      await initUser();
      const tasks = await loadData("tasks");
      setAllTasks(tasks);
      const user = await isFreshStart();
    };
    load();
  }, []);

  useEffect(() => {
    if (tasks?.length) {
      let completed = tasks?.filter((el) => el.completed === true).length;
      let total = tasks.length;
      setStatus(`${completed}/${total}`);
    }
  }, [tasks]);

  const handleTranscribingAndExtraction = async (uri: string) => {
    try {
      setLoader(true);
      const text = await handleAudioToText(uri);
      const extract = await scheduleExtact(text);
      let arr = [
        ...tasks,
        ...extract.tasks.map((el: string, index: number) => {
          return {
            name: el,
            completed: false,
            id: Crypto.randomUUID(),
          };
        }),
      ];
      setAllTasks(arr);
      saveData(arr);
      setLoader(false);
    } catch (e) {
      console.log("error: [handleTranscribing] => ", e);
      Alert.alert("Something went wrong!");
      setLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={images.tasksHeader}
        style={styles.bgImageContainer}
        imageStyle={styles.bgImageStyle}
      >
        <View style={styles.fade} />

        <Text style={{ color: "#fff", fontSize: 50, fontWeight: "bold" }}>
          Today's
        </Text>
        <Text style={{ color: "#fff", fontSize: 50, fontWeight: "bold" }}>
          Goal
        </Text>

        <TextContainer value={status} size={20} customstyle={{}} />
        <View
          style={{
            height: windowHeight * 0.07,
            width: windowHeight * 0.07,
            borderRadius: (windowHeight * 0.07) / 2,
            borderWidth: 2,
            borderColor: "rgba(255, 255, 255, 0.2)",
            margin: 0,
            position: "absolute",
            right: "80%",
            top: "15%",
            transform: [{ translateX: -(windowHeight * 0.07) / 2 }],
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <TouchableOpacity
            style={{
              height: windowHeight * 0.07,
              width: windowHeight * 0.07,
            }}
            onPress={async () => {
              router.navigate("/menu");
            }}
          >
            <Image source={images.navicon} style={styles.audioBtnIcon} />
          </TouchableOpacity>
        </View>
        {loader ? (
          <LottieAnimation
            source={require("./AI Searching.json")}
            width={100}
            height={100}
            speed={1}
            onFinish={() => console.log("Done!")}
            style={{
              position: "absolute",
              right: "5%",
              bottom: "5%",
              transform: [{ translateX: -(windowHeight * 0.07) / 2 }],
            }}
          />
        ) : (
          <AudioRecorder
            handleRecordedURI={async (uri) => {
              await handleTranscribingAndExtraction(uri);
            }}
          />
        )}
      </ImageBackground>
      <View
        style={{
          height: windowHeight * 0.55,
          width: windowWidth,
          paddingVertical: 10,
          paddingHorizontal: 10,
        }}
      >
        <FlashList
          data={tasks}
          renderItem={({ item }) => (
            <List
              title={item?.name || ""}
              id={item.id}
              completed={item.completed}
              handleDelete={(id) => {
                Alert.alert(
                  "Confirmation",
                  "Are you sure to delete this?",
                  [
                    {
                      text: "No",
                      onPress: () => console.log("Cancelled"),
                      style: "cancel",
                    },
                    {
                      text: "Yes",
                      onPress: async () => {
                        setAllTasks((prev) =>
                          prev.filter((el) => el.id !== id)
                        );
                        await saveData(tasks);
                      },
                      style: "destructive",
                    },
                  ],
                  { cancelable: true }
                );
              }}
              handleTitleChange={async (text, id) => {
                setAllTasks((prev) =>
                  prev.map((el) => (el.id === id ? { ...el, name: text } : el))
                );
                await saveData(tasks);
              }}
              handleClick={async (id) => {
                setAllTasks((prev) =>
                  prev.map((el) =>
                    el.id === id ? { ...el, completed: !el.completed } : el
                  )
                );
                await saveData(tasks);
              }}
            />
          )}
        />
      </View>
    </View>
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

    borderRadius: "50%",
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
    margin: "auto",
  },
  blurView: {
    height: windowHeight * 0.07,
    width: windowHeight * 0.07,
    borderRadius: (windowHeight * 0.07) / 2,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    margin: 0,
    position: "absolute",
    right: "5%",
    bottom: "5%",
    transform: [{ translateX: -(windowHeight * 0.07) / 2 }],
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    zIndex: 1000,
  },
  fade: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  bgImageContainer: {
    height: windowHeight * 0.4,
    width: windowWidth,
    flexDirection: "column",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  bgImageStyle: {
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
  },
});
