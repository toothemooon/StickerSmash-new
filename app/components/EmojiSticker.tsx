import { ImageSourcePropType, View } from "react-native";
import { Image } from "expo-image";

type Props = {
  imageSize: number;
  stickerSource: ImageSourcePropType;
};

export default function EmojiPicker(props: Props) {
  return (
    <View style={{ top: -350 }}>
      <Image source={props.stickerSource} style={{ width: props.imageSize, height: props.imageSize }} />
    </View>
  );
}
