import LottieView from "lottie-react-native";
import React, { useEffect, useRef } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

interface LottieAnimationProps {
  source: any;
  autoPlay?: boolean;
  loop?: boolean;
  speed?: number;
  style?: ViewStyle;
  width?: number;
  height?: number;
  onFinish?: () => void;
}

export default function LottieAnimation({
  source,
  autoPlay = true,
  loop = true,
  speed = 1,
  style,
  width = 200,
  height = 200,
  onFinish,
}: LottieAnimationProps) {
  const animationRef = useRef(null);

  useEffect(() => {
    if (autoPlay) {
      animationRef?.current?.play();
    }
  }, [autoPlay]);

  return (
    <View style={[styles.container, style]}>
      <LottieView
        ref={animationRef}
        source={source}
        autoPlay={autoPlay}
        loop={loop}
        speed={speed}
        style={[styles.animation, { width, height }]}
        onAnimationFinish={onFinish}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  animation: {
    width: 200,
    height: 200,
  },
});

// Usage examples:
//
// 1. Basic usage with local JSON:
// <LottieAnimation source={require('./loading.json')} />
//
// 2. From URL:
// <LottieAnimation source={{ uri: 'https://example.com/animation.json' }} />
//
// 3. Custom size and speed:
// <LottieAnimation
//   source={require('./loader.json')}
//   width={150}
//   height={150}
//   speed={1.5}
// />
//
// 4. No loop with callback:
// <LottieAnimation
//   source={require('./success.json')}
//   loop={false}
//   onFinish={() => console.log('Animation done!')}
// />
//
// 5. Custom styling:
// <LottieAnimation
//   source={require('./icon.json')}
//   style={{ backgroundColor: '#f0f0f0', borderRadius: 10 }}
// />
