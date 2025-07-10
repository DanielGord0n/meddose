import type React from "react"
import { View, type ViewStyle } from "react-native"

interface SimpleGradientProps {
  colors: string[]
  style?: ViewStyle
  children?: React.ReactNode
}

export default function SimpleGradient({ colors, style, children }: SimpleGradientProps) {
  // Use the first color as fallback
  const backgroundColor = colors[0] || "#2dd4bf"

  return <View style={[{ backgroundColor }, style]}>{children}</View>
}
