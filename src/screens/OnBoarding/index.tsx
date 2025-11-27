import { TextContainer } from "@/components/TextContainer";
import { initUser, isFreshStart } from "@/utils";
import { useRouter } from "expo-router";
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { images } from "../../../assets/images";
import { GetStartedButton } from "./GetStartetButton";
import InfoCarousel from "./InfoCarousel";
export const OnBoardingScreen = () => {
  const router = useRouter();
  const windowWidth = Dimensions.get("window").width;
  const windowHeight = Dimensions.get("window").height;
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.container}
        edges={["left", "right", "bottom"]}
      >
        <ImageBackground
          source={images.onboardingBg}
          resizeMode="cover"
          style={styles.image}
        >
          <View
            style={{
              height: windowHeight * 0.1,
              width: windowWidth,

              position: "absolute",
              marginTop: 30,
              top: 0,
              paddingHorizontal: 10,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Image
              source={images.icon}
              style={{ height: 50, width: 50, margin: 5 }}
            />
            <TextContainer
              value="sayluno"
              size={20}
              customstyle={{ fontWeight: "bold" }}
            />
          </View>
          <View
            style={{
              height: windowHeight * 0.4,
              width: windowWidth,
              paddingHorizontal: 10,
              position: "absolute",
              bottom: 0,
            }}
          >
            <InfoCarousel
              items={[
                {
                  id: 1,
                  subtext: "Hello there!",
                  heading: "Get timely reminders so nothing slips ",
                },
                {
                  id: 2,
                  subtext: "Easy to use",
                  heading: "Scheduled Instantly added to your calendar",
                },
                {
                  id: 3,
                  subtext: "Let's begin.",
                  heading: "Add events to your calendar effortlessly",
                },
              ]}
            />
            <GetStartedButton
              onPress={async () => {
                const user = await isFreshStart();
                if (!user) {
                  await initUser();
                  router.navigate("/tasks");
                }
              }}
              text="Get Started"
            />
          </View>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 42,
    lineHeight: 84,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000c0",
  },
});
