"use client"

import { useState } from "react"
import { useServerInsertedHTML } from "next/navigation"
import createCache from "@emotion/cache"
import { CacheProvider } from "@emotion/react"
import { ChakraProvider } from "@chakra-ui/react"
import { ColorModeProvider } from "@/components/ui/color-mode"
import { system } from "@/theme"

type InsertedStyle = {
  name: string
  isGlobal: boolean
}

export function Provider({ children }: { children: React.ReactNode }) {
  const [{ cache, flush }] = useState(() => {
    const emotionCache = createCache({ key: "css" })
    emotionCache.compat = true

    const prevInsert = emotionCache.insert
    let inserted: InsertedStyle[] = []

    emotionCache.insert = (...args) => {
      const [selector, serialized] = args
      if (emotionCache.inserted[serialized.name] === undefined) {
        inserted.push({
          name: serialized.name,
          isGlobal: !selector,
        })
      }
      return prevInsert(...args)
    }

    const flushInserted = () => {
      const prevInserted = inserted
      inserted = []
      return prevInserted
    }

    return { cache: emotionCache, flush: flushInserted }
  })

  useServerInsertedHTML(() => {
    const inserted = flush()
    if (inserted.length === 0) {
      return null
    }

    let styles = ""
    let dataEmotionAttribute = cache.key
    const globals: Array<{ name: string; style: string }> = []

    for (const { name, isGlobal } of inserted) {
      const style = cache.inserted[name]
      if (typeof style !== "string") continue

      if (isGlobal) {
        globals.push({ name, style })
      } else {
        styles += style
        dataEmotionAttribute += ` ${name}`
      }
    }

    return (
      <>
        {globals.map(({ name, style }) => (
          <style
            key={name}
            data-emotion={`${cache.key}-global ${name}`}
            dangerouslySetInnerHTML={{ __html: style }}
          />
        ))}
        {styles && (
          <style
            data-emotion={dataEmotionAttribute}
            dangerouslySetInnerHTML={{ __html: styles }}
          />
        )}
      </>
    )
  })

  return (
    <CacheProvider value={cache}>
      <ChakraProvider value={system}>
        <ColorModeProvider forcedTheme="light" enableSystem={false}>
          {children}
        </ColorModeProvider>
      </ChakraProvider>
    </CacheProvider>
  )
}