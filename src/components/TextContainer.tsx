import { Text } from "react-native";

export const TextContainer = ({
  value,
  size,
  customstyle,
}: {
  value: string;
  size: number;
  customstyle: object;
}) => {
  return (
    <Text
      style={{
        color: "#fff",

        fontSize: size,
        margin: 5,
        ...customstyle,
      }}
    >
      {value}
    </Text>
  );
};
