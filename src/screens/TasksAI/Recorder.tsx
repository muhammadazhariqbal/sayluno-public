import LottieAnimation from "@/components/LottieAnimation";
import { windowHeight, windowWidth } from "@/utils";
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
} from "expo-audio";
import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
import { Alert, Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { audioBTNIcons } from "../../../assets/images";

export const AudioRecorder = ({
  handleRecordedURI,
}: {
  handleRecordedURI: (value: string) => void;
}) => {
  const [status, setStatus] = useState(false);
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const record = async () => {
    await audioRecorder.prepareToRecordAsync();
    audioRecorder.record();
    setStatus(true);
  };

  const stopRecording = async () => {
    await audioRecorder.stop();
    if (audioRecorder.uri) {
      handleRecordedURI(audioRecorder.uri);
    }
    setStatus(false);
  };

  //@notes: Request permissions once
  useEffect(() => {
    (async () => {
      const permissionStatus =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!permissionStatus.granted) {
        return Alert.alert("Permission to access microphone was denied");
      }

      setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });
    })();
  }, []);

  return (
    <View style={styles.blurView}>
      {status ? (
        <TouchableOpacity
          onPress={async () => {
            await stopRecording();
          }}
        >
          <LottieAnimation
            source={require("./recordingAnimation.json")}
            width={50}
            height={50}
            speed={1}
            onFinish={() => console.log("Done!")}
            style={{}}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            height: windowHeight * 0.07,
            width: windowHeight * 0.07,
          }}
          onPress={async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            await record();
          }}
        >
          <Image source={audioBTNIcons.mic} style={styles.audioBtnIcon} />
        </TouchableOpacity>
      )}
    </View>
  );
};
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
