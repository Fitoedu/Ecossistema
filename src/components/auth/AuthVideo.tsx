"use client";

import { Box } from "@chakra-ui/react";

export function AuthVideo() {
  return (
    <Box
      position="fixed"
      inset="0"
      w="100%"
      h="100%"
      overflow="hidden"
      zIndex="0"
      bg="primary.950"
      pointerEvents="none"
    >
      <video
        src="/assets/animation.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Vídeo animado do EducaFito"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <Box
        position="absolute"
        inset="0"
        bg="blackAlpha.500"
      />
    </Box>
  );
}
