import React from "react"
import { View, Text, TouchableOpacity } from "react-native"

const numbers = [
  ["1","2","3"],
  ["4","5","6"],
  ["7","8","9"],
  ["","0","⌫"],
]

export default function NumberPad({ onPress, onDelete }: any) {
  return (
    <View className="mt-auto">

      {numbers.map((row, i) => (
        <View key={i} className="flex-row justify-center mb-4">

          {row.map((num, j) => (
            <TouchableOpacity
              key={j}
              disabled={num === ""}
              onPress={() =>
                num === "⌫" ? onDelete() : onPress(num)
              }
              className="w-20 h-20 mx-3 rounded-full bg-gray-800 justify-center items-center"
            >
              <Text className="text-white text-2xl">
                {num}
              </Text>
            </TouchableOpacity>

          ))}

        </View>
      ))}

    </View>
  )
}
