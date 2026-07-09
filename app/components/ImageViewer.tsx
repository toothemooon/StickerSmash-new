/**
 * ImageViewer 组件
 * -----------------
 * 功能：显示要编辑的主图片。
 *
 * - 如果用户从相册选了图（selectedImage），就显示选中的图片
 * - 否则显示默认的占位图（imgSource）
 *
 * 使用 expo-image 替代 React Native 内置 Image，
 * 以获得更好的性能和缓存支持。
 */
import { ImageSourcePropType, StyleSheet } from "react-native";
import { Image } from "expo-image";

// ─── Props 类型定义 ───────────────────────────────────────
type Props = {
  /** 默认占位图（require 导入的静态资源） */
  imgSource: ImageSourcePropType;
  /** 用户从相册选择的图片 URI（可选，选了之后优先显示） */
  selectedImage?: string;
};

// ─── 组件 ──────────────────────────────────────────────────
export default function ImageViewer(props: Props) {
  // 如果有 selectedImage（用户选择了图片），就用 uri 方式加载；
  // 否则用默认的 imgSource（require 的本地资源）
  const imageSource = props.selectedImage
    ? { uri: props.selectedImage }
    : props.imgSource;

  return <Image source={imageSource} style={styles.image} />;
}

// ─── 样式 ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18, // 圆角，让图片看起来更柔和
  },
});
