import React from "react";
import { Text, View } from "react-native";

const app = () => {
  return (
    <View className=" bg-black flex flex-col justify-center items-center h-screen px-5 gap-y-5">
      <Text className="text-5xl text-white text-center">App</Text>
      <Text className="text-white text-xl text-center">
        This is starter project for react native with tailwindcss and
        nativewind, so any one can start their project with tailwindcss and
        nativewind
      </Text>
      <Text className="text-blue-500 text-xl text-center">
        Let's start our journey
      </Text>
    </View>
  );
};

export default app;
