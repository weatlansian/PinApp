import React, { useState } from "react"
import { View, Text, Dimensions } from "react-native"
import NumberPad from "./NumberPad"

const { width, height } = Dimensions.get("window")

export default function PinScreen() {
  const [pin, setPin] = useState("")

  const handlePress = (num: string) => {
    if (pin.length < 6) {
      setPin((prev) => prev + num)
    }
  }

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1))
  }

  return (
    <View className="flex-1 bg-black justify-center items-center" testID="pin-dot">
      {/* iPad Container */}
      <View
        className="bg-gray-900 rounded-3xl p-10"
        style={{
          width: width * 0.6,
          height: height * 0.8,
        }}
      >
        <Text className="text-white text-3xl text-center mb-8">Enter Passcode</Text>

        {/* PIN Dots */}
        <View className="flex-row justify-center mb-10">
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              className={`w-4 h-4 mx-3 rounded-full ${pin[i] ? "bg-white" : "bg-gray-600"}`}
            />
          ))}
        </View>

        <NumberPad onPress={handlePress} onDelete={handleDelete} />
      </View>
    </View>
  )
}
