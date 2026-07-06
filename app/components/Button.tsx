import { StyleSheet, View, Pressable, Text } from "react-native";

type Props = {
  label: string;
};

export default function Button(props: Props) {
  return (
    <View>
      <Pressable
        onPress={() => {
          alert("You pressed a button.");
        }}
      >
        <Text>{props.label}</Text>
      </Pressable>
    </View>
  );
}
