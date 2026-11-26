import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import * as Clipboard from "expo-clipboard";

export default function App() {
  const [text, setText] = useState("");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (result.canceled) return;

    try {
      const imageUri = result.assets[0].uri;

      const formData = new FormData();

      formData.append("file", {
        uri: imageUri,
        type: "image/jpeg",
        name: "image.jpg",
      });

      formData.append("language", "rus");
      formData.append("OCREngine", "2");

      const response = await fetch(
        "https://api.ocr.space/parse/image",
        {
          method: "POST",
          headers: {
            apikey: "K84404168188957",
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (
        data.ParsedResults &&
        data.ParsedResults.length > 0
      ) {
        setText(data.ParsedResults[0].ParsedText);
      } else {
        setText("Текст не найден");
      }
    } catch (error) {
      console.log(error);
      setText("Ошибка распознавания");
    }
  };

  const copyText = async () => {
    await Clipboard.setStringAsync(text);
  };

  return (
    <View style={styles.container}>
      <Button
        title="Выбрать фото"
        onPress={pickImage}
      />

      <Text style={styles.title}>
        Распознанный текст
      </Text>

      <ScrollView style={styles.box}>
        <Text>{text}</Text>
      </ScrollView>

      <Button
        title="Копировать текст"
        onPress={copyText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
  },
  box: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
  },
});