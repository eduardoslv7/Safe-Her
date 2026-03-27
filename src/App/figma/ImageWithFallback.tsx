import React, { useState } from 'react'
import { View, Image, StyleSheet, ImageProps } from 'react-native'

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

type Props = ImageProps & {
  fallbackStyle?: any
}

export function ImageWithFallback({
  source,
  style,
  fallbackStyle,
  ...rest
}: Props) {
  const [didError, setDidError] = useState(false)

  if (didError) {
    return (
      <View style={[styles.fallbackContainer, style, fallbackStyle]}>
        <Image
          source={{ uri: ERROR_IMG_SRC }}
          style={styles.fallbackImage}
          {...rest}
        />
      </View>
    )
  }

  return (
    <Image
      source={source}
      style={style}
      {...rest}
      onError={() => setDidError(true)}
    />
  )
}

const styles = StyleSheet.create({
  fallbackContainer: {
    backgroundColor: '#f3f4f6', // equivalente ao gray-100
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackImage: {
    width: 40,
    height: 40,
    opacity: 0.3,
  },
})