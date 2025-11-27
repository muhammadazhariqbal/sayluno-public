import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface GetStartedButtonProps {
  onPress: () => void;
  text: string;
}

export const GetStartedButton = ({ onPress, text }: GetStartedButtonProps) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const [isDragging, setIsDragging] = useState(false);
  const windowWidth = Dimensions.get("window").width;
  const windowHeight = Dimensions.get("window").height;
  const buttonWidth = windowWidth * 0.95;

  const circleSize = windowWidth * 0.15;
  const maxSlideDistance = buttonWidth - circleSize - 10;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setIsDragging(true);
      },
      onPanResponderMove: (_, gestureState) => {
        const newValue = Math.max(
          0,
          Math.min(gestureState.dx, maxSlideDistance)
        );
        translateX.setValue(newValue);
      },
      onPanResponderRelease: (_, gestureState) => {
        setIsDragging(false);
        if (gestureState.dx >= maxSlideDistance * 0.8) {
          onPress();
          Animated.timing(translateX, {
            toValue: maxSlideDistance,
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            setTimeout(() => {
              Animated.spring(translateX, {
                toValue: 0,
                useNativeDriver: false,
              }).start();
            }, 300);
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <LinearGradient
      colors={["#23717B", "#12B2C1"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        ...styles.ParentContainer,
        height: windowHeight * 0.1,
        width: buttonWidth,
      }}
    >
      <View
        style={{
          ...styles.container,
          height: windowHeight * 0.1,
          width: buttonWidth,
        }}
      >
        {isDragging && (
          <Animated.View
            style={[
              styles.blackTrail,
              {
                width: Animated.add(translateX, 75),
              },
            ]}
          />
        )}

        <Animated.View
          {...panResponder.panHandlers}
          style={[
            {
              ...styles.circle,
              height: windowWidth * 0.15,
              width: windowWidth * 0.15,
            },
            { transform: [{ translateX }] },
          ]}
        >
          <Ionicons name="arrow-forward" size={30} color="#23717B" />
        </Animated.View>

        <View style={styles.textContainer}>
          <Text style={styles.text}>{text}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    paddingVertical: 2,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  ParentContainer: {
    alignSelf: "center",
    paddingVertical: 2,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    marginBottom: 10,
  },
  blackTrail: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "#000",
    borderRadius: 50,
    zIndex: 1,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
  },
  circle: {
    borderRadius: 35,
    backgroundColor: "#fff",
    position: "absolute",
    left: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  text: {
    color: "#fff",
    fontSize: 30,
    textAlign: "center",
  },
});
