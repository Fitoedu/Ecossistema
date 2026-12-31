"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Flex,
  Grid,
  HStack,
  Text,
  VStack,
  SimpleGrid,
  Icon,
  Link,
} from "@chakra-ui/react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  Apple,
  BadgeCheck,
  BarChart3,
  Bug,
  ClipboardCheck,
  ChevronUp,
  Coins,
  Droplets,
  Eye,
  FlaskConical,
  Leaf,
  Lightbulb,
  MapPin,
  Microscope,
  ShieldCheck,
  Search,
  Sprout,
  Sun,
  Target,
  Telescope,
  TreePine,
  Users,
  ExternalLink,
} from "lucide-react";
import PestModalGallery from "../pages/pests/PestModalGallery";
import Quiz from "../pages/quiz/Quiz";
import type { CartilhaQuizState } from "../../useCartilhaState";
import { ImageDiscoveryHotspotGrid } from "../ui/ImageDiscoveryHotspot";
import InvasivePlantGallery from "../pages/cases/InvasivePlantGallery";
import AllyGallery from "../pages/allies/AllyGallery";
import BorderInvestigationCases from "../pages/cases/BorderInvestigationCases";
import AmapaCasesSection from "../pages/cases/AmapaCasesSection";
import type {
  PageCoverData,
  PageContentData,
  PageLapbookData,
  PagePestGalleryData,
  PageMouthpartsData,
  PageHotspotData,
  PageImpactData,
  PageAlertData,
  PageOrgaosData,
  PageChainData,
  PageQuizData,
  PageFindTheHeroData,
  PageClosingData,
  PageAmapaCasesData,
  CalloutData,
  ImageCardData,
} from "../../data/cartilha-data";
import { Avatar } from "./Avatar";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import MascotSpeech from "../ui/MascotSpeech";
import DragAndDropSorter from "../ui/DragAndDropSorter";

function SectionBadge({
  children,
  mb = 4,
}: {
  children: React.ReactNode;
  mb?: number | string;
}) {
  return (
    <Box
      display="inline-flex"
      alignItems="center"
      gap="6px"
      bg="#2E7D32"
      color="white"
      fontSize="0.7rem"
      fontWeight="700"
      px="14px"
      py="5px"
      borderRadius="999px"
      letterSpacing="0.06em"
      textTransform="uppercase"
      mb={mb}
    >
      {children}
    </Box>
  );
}

function PageTitle({
  children,
  mb = 2,
}: {
  children: React.ReactNode;
  mb?: number | string;
}) {
  return (
    <Text
      as="h1"
      fontSize="clamp(1.6rem, 4vw, 2.2rem)"
      fontWeight="800"
      color="#1B5E20"
      lineHeight="1.2"
      mb={mb}
      letterSpacing="-0.01em"
    >
      {children}
    </Text>
  );
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <Text as="span" color="#F57F17">
      {children}
    </Text>
  );
}

function LeadText({
  children,
  mb = 6,
}: {
  children: React.ReactNode;
  mb?: number | string;
}) {
  return (
    <Text
      fontSize={{ base: "sm", sm: "1rem" }}
      color="gray.700"
      lineHeight={{ base: "1.6", sm: "1.75" }}
      mb={mb}
    >
      {children}
    </Text>
  );
}

export function Callout({
  variant = "green",
  title,
  children,
  mt,
  compact = false,
  titleColor,
  titleFontWeight,
  avatarSrc,
  avatarAlt,
  avatarObjectPosition,
}: {
  variant?: CalloutData["variant"];
  title: string;
  children: React.ReactNode;
  mt?: number | string;
  compact?: boolean;
  titleColor?: string;
  titleFontWeight?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  avatarObjectPosition?: string;
}) {
  const styles = {
    green: {
      bg: "#E8F5E9",
      border: "rgba(46,125,50,0.2)",
      titleColor: "#1B5E20",
      src: "/assets/dona_fito_meio_corpo.webp",
    },
    yellow: {
      bg: "#FFF9C4",
      border: "rgba(251,192,45,0.4)",
      titleColor: "#F57F17",
      src: "/assets/joaninha_corpo_todo.webp",
    },
    red: {
      bg: "#FFEBEE",
      border: "rgba(198,40,40,0.2)",
      titleColor: "#C62828",
      src: "/assets/dona_fito_meio_corpo.webp",
    },
  };
  const s = styles[variant];
  return (
    <Box
      display={{ base: "grid", md: "flex" }}
      alignItems="flex-start"
      flexDirection="row"
      gridTemplateColumns="auto minmax(0, 1fr)"
      gridTemplateAreas={{ base: '"avatar title" "body body"' }}
      bg={s.bg}
      border={`1px solid ${s.border}`}
      borderRadius={{ base: "md", md: "16px" }}
      p={
        compact
          ? { base: "12px 14px", sm: "12px 16px" }
          : { base: "16px 18px", sm: "20px 24px" }
      }
      mt={mt}
      columnGap={{ base: 3, md: 4 }}
      rowGap={{ base: 2, md: 4 }}
      w="100%"
      maxW="100%"
      minW={0}
      boxSizing="border-box"
    >
      <Box gridArea="avatar" flexShrink={0}>
        <Avatar
          src={avatarSrc ?? s.src}
          alt={avatarAlt}
          objectPosition={avatarObjectPosition}
        />
      </Box>
      <Box display={{ base: "contents", md: "block" }} flex="1" minW={0}>
        <Text
          gridArea="title"
          alignSelf="center"
          display="block"
          fontSize={{ base: "sm", sm: "0.95rem" }}
          fontWeight={titleFontWeight ?? "700"}
          mb={{ base: 0, md: 1 }}
          color={titleColor ?? s.titleColor}
        >
          {title}
        </Text>
        <Text
          gridArea="body"
          fontSize={{ base: "sm", sm: "0.9rem" }}
          lineHeight={{ base: "1.6", sm: "1.65" }}
          color="#212121"
        >
          {children}
        </Text>
      </Box>
    </Box>
  );
}

function Divider() {
  return (
    <Box
      h="1px"
      bg="linear-gradient(90deg, transparent, rgba(46,125,50,0.2), transparent)"
      my={6}
    />
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Text
      fontSize="0.7rem"
      textTransform="uppercase"
      letterSpacing="0.1em"
      fontWeight="700"
      color="#2E7D32"
      mb={3}
    >
      {children}
    </Text>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   FLIP CARDS — Página 3
───────────────────────────────────────────────────────────────────────── */

const FITOSSANIDADE_CARDS = [
  {
    title: "Phyton",
    subtitle: "Origem da Palavra",
    explanation:
      "Esse termo carrega uma ideia que vai além de planta: representa o crescimento, o desenvolvimento e a vida vegetal.",
    bg: "green.50",
    border: "green.200",
    accent: "green.700",
  },
  {
    title: "Sanitas",
    subtitle: "Significado de Saúde",
    explanation:
      "Significa sadio, saudável ou em boas condições.",
    bg: "yellow.50",
    border: "yellow.300",
    accent: "yellow.700",
  },
  {
    title: "Segurança Alimentar",
    subtitle: "Alimento para todos",
    explanation:
      "Garante alimentos saudáveis para a população.",
    bg: "orange.50",
    border: "orange.300",
    accent: "orange.700",
  },
  {
    title: "Agricultura Familiar",
    subtitle: "Força da nossa região",
    explanation:
      "Protege a renda e a produção dos pequenos agricultores da nossa região.",
    bg: "teal.50",
    border: "teal.200",
    accent: "teal.700",
  },
] as const;

function FitossanidadeFlipCard({
  card,
}: {
  card: (typeof FITOSSANIDADE_CARDS)[number];
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const showingBack = isFlipped || isHovered;

  return (
    <Box
      h={{ base: "190px", sm: "205px" }}
      cursor="pointer"
      position="relative"
      style={{ perspective: "1000px" }}
      onClick={() => setIsFlipped((current) => !current)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      aria-label={`${card.title}: ${showingBack ? "explicação" : "ver explicação"}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setIsFlipped((current) => !current);
        }
      }}
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        animate={{ rotateY: showingBack ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden" }}
          bg={card.bg}
          border="1px solid"
          borderColor={card.border}
          borderRadius="16px"
          p={{ base: 4, sm: 5 }}
          display="flex"
          flexDir="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 4px 12px rgba(0,0,0,0.08)"
        >
          <Text
            fontSize={{ base: "1rem", sm: "1.1rem" }}
            fontWeight="800"
            color={card.accent}
          >
            {card.title}
          </Text>
          <Text
            mt={2}
            fontSize="0.72rem"
            fontWeight="700"
            color={card.accent}
            opacity={0.8}
          >
            {card.subtitle}
          </Text>
        </Box>

        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          bg={card.accent}
          borderRadius="16px"
          p={{ base: 4, sm: 5 }}
          display="flex"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 4px 12px rgba(0,0,0,0.12)"
        >
          <Text
            fontSize={{ base: "0.8rem", sm: "0.85rem" }}
            lineHeight="1.55"
            color="white"
            fontWeight="600"
          >
            {card.explanation}
          </Text>
        </Box>
      </motion.div>
    </Box>
  );
}

function FitossanidadeFlipCards() {
  return (
    <Box my={6}>
      <Text
        fontSize="0.78rem"
        fontWeight="600"
        color="green.700"
        textAlign="center"
        mb={3}
      >
        Clique em cada cartão para virar e descobrir o significado!
      </Text>
      <SimpleGrid
        columns={{ base: 2, sm: 2 }}
        gap={{ base: 3, sm: 4 }}
        css={{
          "@media (max-width: 639px)": {
            gap: "16px",
          },
        }}
      >
        {FITOSSANIDADE_CARDS.map((card) => (
          <FitossanidadeFlipCard key={card.title} card={card} />
        ))}
      </SimpleGrid>
    </Box>
  );
}

const PLANT_PROCESS_STEPS = [
  {
    title: "Luz Solar",
    label: "Energia",
    explanation:
      "A luz do sol fornece a energia que a planta precisa para começar a produzir seu alimento.",
    icon: Sun,
    bg: "yellow.50",
    border: "yellow.300",
    accent: "orange.600",
  },
  {
    title: "Água e Solo",
    label: "Nutrientes",
    explanation:
      "As raízes absorvem água e nutrientes do solo para manter a planta forte e saudável.",
    icon: Droplets,
    bg: "green.50",
    border: "green.200",
    accent: "green.700",
  },
  {
    title: "A Máquina (Folha)",
    label: "Transformação",
    explanation:
      "Nas folhas, a planta transforma luz, água e nutrientes em energia e matéria para crescer.",
    icon: Leaf,
    bg: "orange.50",
    border: "orange.300",
    accent: "orange.700",
  },
  {
    title: "Produto Final",
    label: "Alimento Gostoso!",
    explanation:
      "O resultado são frutos, sementes, raízes e folhas que chegam à nossa mesa.",
    icon: Apple,
    bg: "green.50",
    border: "green.200",
    accent: "green.800",
  },
] as const;

function PlantProcessFlow() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const selectedStep = hoveredStep ?? activeStep;

  return (
    <Box my={6}>
      <Text
        fontSize="0.78rem"
        fontWeight="600"
        color="green.700"
        textAlign="center"
        mb={4}
      >
        Clique em cada etapa do processo para ver como a planta fabrica o nosso
        alimento!
      </Text>
      <Box
        display="flex"
        flexDir={{ base: "column", md: "row" }}
        alignItems={{ base: "stretch", md: "flex-start" }}
        gap={{ base: 3, md: 2 }}
      >
        {PLANT_PROCESS_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isSelected = selectedStep === index;
          const isActive = activeStep === index;

          return (
            <Box
              key={step.title}
              display="flex"
              flex={{ md: 1 }}
              alignItems="center"
              gap={{ base: 3, md: 2 }}
              flexDir={{ base: "column", md: "row" }}
              w="full"
            >
              <Box flex="1" w="full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                >
                  <Box
                    bg={step.bg}
                    border="1px solid"
                    borderRadius="16px"
                    p={{ base: 4, md: 3 }}
                    minH={{ base: "125px", md: "145px" }}
                    display="flex"
                    flexDir="column"
                    alignItems="center"
                    justifyContent="center"
                    textAlign="center"
                    cursor="pointer"
                    borderWidth="1px"
                    borderColor={isActive ? step.accent : step.border}
                    boxShadow={isSelected ? "0 2px 8px rgba(46,125,50,0.16)" : "sm"}
                    transition="border-color 0.2s ease, box-shadow 0.2s ease"
                    onClick={() =>
                      setActiveStep(activeStep === index ? null : index)
                    }
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isSelected}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveStep(activeStep === index ? null : index);
                      }
                    }}
                  >
                    <Box
                      w="42px"
                      h="42px"
                      borderRadius="12px"
                      bg="white"
                      color={step.accent}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      mb={2}
                    >
                      <Icon size={24} strokeWidth={2.2} aria-hidden="true" />
                    </Box>
                    <Text
                      fontSize="0.83rem"
                      fontWeight="800"
                      color={step.accent}
                      lineHeight="1.25"
                    >
                      {step.title}
                    </Text>
                    <Text
                      mt={1}
                      fontSize="0.68rem"
                      fontWeight="700"
                      color={step.accent}
                      opacity={0.8}
                    >
                      {step.label}
                    </Text>
                  </Box>
                </motion.div>
              </Box>
              {index < PLANT_PROCESS_STEPS.length - 1 && (
                <Text
                  display={{ base: "none", md: "block" }}
                  color="green.500"
                  fontSize="1.4rem"
                  fontWeight="800"
                  aria-hidden="true"
                >
                  →
                </Text>
              )}
            </Box>
          );
        })}
      </Box>

      <Box
        mt={4}
        minH={{ base: "82px", md: "72px" }}
        bg="white"
        border="1px solid"
        borderColor={
          selectedStep === null
            ? "green.200"
            : PLANT_PROCESS_STEPS[selectedStep].border
        }
        borderRadius="14px"
        p={4}
        display="flex"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        boxShadow="sm"
        overflow="hidden"
      >
        <motion.div
          key={selectedStep ?? "hint"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <Text fontSize="0.75rem" lineHeight="1.5" color="gray.800" fontWeight="600">
            {selectedStep === null
              ? "Selecione uma etapa para descobrir como a planta fabrica o nosso alimento."
              : PLANT_PROCESS_STEPS[selectedStep].explanation}
          </Text>
        </motion.div>
      </Box>
    </Box>
  );
}

function IconCardsGrid({ cards }: { cards: ImageCardData[] }) {
  const cols = Math.min(cards.length, 4);

  return (
    <Grid
      templateColumns={{ base: "repeat(2, 1fr)", md: `repeat(${cols}, 1fr)` }}
      gap={{ base: 4, sm: 6 }}
      my={6}
    >
      {cards.map((card) => (
        <Box
          key={card.label}
          bg="white"
          border="1px solid"
          borderColor="rgba(46,125,50,0.14)"
          borderRadius="16px"
          p="16px 12px"
          textAlign="center"
          display="flex"
          flexDir="column"
          alignItems="center"
          gap={2}
          boxShadow="0 4px 12px rgba(0,0,0,0.08)"
        >
          <Image
            src={card.imageSrc}
            alt={card.alt}
            width={card.display === "full" ? 500 : 52}
            height={card.display === "full" ? 180 : 52}
            style={{
              objectFit: card.display === "full" ? "cover" : "contain",
              width: card.display === "full" ? "100%" : "52px",
              height: card.display === "full" ? "120px" : "52px",
              borderRadius: "12px",
            }}
          />
          <Text
            fontSize="0.75rem"
            fontWeight="600"
            color="#2E7D32"
            lineHeight="1.3"
          >
            {card.label}
          </Text>
        </Box>
      ))}
    </Grid>
  );
}

function CalloutList({
  callouts,
  startMt = 0,
  compact = false,
  avatarSrc,
  avatarAlt,
  avatarObjectPosition,
}: {
  callouts: CalloutData[];
  startMt?: number;
  compact?: boolean;
  avatarSrc?: string;
  avatarAlt?: string;
  avatarObjectPosition?: string;
}) {
  return (
    <>
      {callouts.map((c, i) => (
        <Callout
          key={i}
          variant={c.variant}
          title={c.title}
          mt={i === 0 ? startMt : 4}
          compact={compact}
          avatarSrc={avatarSrc}
          avatarAlt={avatarAlt}
          avatarObjectPosition={avatarObjectPosition}
        >
          {c.text}
        </Callout>
      ))}
    </>
  );
}

function LapbookHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Box
      bg="linear-gradient(135deg, #1B5E20, #2E7D32)"
      borderRadius="20px"
      p={{ base: "20px 18px", sm: "28px 24px" }}
      color="white"
      mb={6}
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        w="180px"
        h="180px"
        borderRadius="50%"
        bg="rgba(255,255,255,0.05)"
        bottom="-60px"
        right="-40px"
        aria-hidden="true"
      />
      <Box
        display="inline-flex"
        alignItems="center"
        gap="6px"
        fontSize="0.68rem"
        textTransform="uppercase"
        letterSpacing="0.1em"
        fontWeight="700"
        bg="rgba(255,255,255,0.2)"
        px="14px"
        py="4px"
        borderRadius="999px"
        mb={3}
      >
        {badge}
      </Box>
      <Text
        as="h1"
        fontSize="clamp(1.2rem, 3.5vw, 1.9rem)"
        fontWeight="900"
        lineHeight="1.2"
        mb={1}
        letterSpacing="-0.02em"
      >
        {title}
      </Text>
      <Text
        fontSize={{ base: "0.8rem", sm: "0.85rem" }}
        opacity={0.85}
        lineHeight="1.65"
      >
        {subtitle}
      </Text>
    </Box>
  );
}

function PersonaGreeting() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.5, delay: 0.55, duration: 0.8 }}
      style={{ width: "100%" }}
    >
      <Box
        bg="white"
        borderRadius="24px"
        boxShadow={[
          "0 2px 0 rgba(255,255,255,0.9) inset",
          "0 -2px 0 rgba(46,125,50,0.06) inset",
          "0 12px 40px rgba(46,125,50,0.18)",
          "0 4px 12px rgba(0,0,0,0.08)",
        ].join(", ")}
        border="1.5px solid rgba(46,125,50,0.15)"
        p={{ base: "16px", sm: "20px", md: "14px 16px" }}
        display="flex"
        gap={{ base: 3, sm: 4 }}
        alignItems="flex-start"
        position="relative"
        overflow="visible"
        css={{
          "@media (max-width: 639px)": {
            flexDirection: "column",
            alignItems: "center",
          },
        }}
      >
        {/* Subtle top-left accent stripe */}
        <Box
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="4px"
          bg="linear-gradient(90deg, #2E7D32, #66BB6A, #FBC02D)"
          borderTopRadius="24px"
          aria-hidden="true"
        />

        {/* Avatar */}
        <Box flexShrink={0}>
          <Avatar src="/assets/dona_fito_meio_corpo.webp" />
          {/* Name tag below avatar */}
          <Box
            mt={1}
            textAlign="center"
            bg="#E8F5E9"
            borderRadius="999px"
            px={2}
            py={2}
          >
            <Text
              fontSize="0.55rem"
              fontWeight="800"
              color="#1B5E20"
              textTransform="uppercase"
              letterSpacing="0.06em"
              lineHeight="1.3"
            >
              Dona Fito
            </Text>
          </Box>
        </Box>

        {/* Speech bubble area */}
        <Box
          flex="1"
          position="relative"
          css={{
            "@media (max-width: 639px)": {
              flex: "none",
              width: "100%",
            },
          }}
        >
          {/* Small pointer triangle on the left */}
          <Box
            position="absolute"
            left="-12px"
            top="14px"
            w={0}
            h={0}
            borderTop="7px solid transparent"
            borderBottom="7px solid transparent"
            borderRight="12px solid #E8F5E9"
            aria-hidden="true"
            css={{ "@media (max-width: 639px)": { display: "none" } }}
          />
          <Box
            bg="#F1F8E9"
            borderRadius="16px"
            p="14px 16px"
            border="1px solid rgba(46,125,50,0.14)"
          >
            <Text
              fontSize="0.82rem"
              fontWeight="600"
              lineHeight="1.7"
              color="#1B5E20"
              letterSpacing="0.01em"
              fontStyle="normal"
            >
              Olá, futuro cientista! As plantas também precisam de cuidados contra
              pragas agrícolas, como insetos, microrganismos que causam doenças em vegetais,
              ácaros e plantas invasoras. Vamos descobrir juntos como cuidar das nossas roças!
              </Text>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
}

/* ─── PageCover ──────────────────────────────────────── */
export function PageCover({ data }: { data: PageCoverData }) {
  const titleLines = data.title.split("\n");

  return (
    <VStack
      gap={0}
      textAlign="center"
      py={{ base: 1, sm: 2, md: 0 }}
      pb={{ base: 4, sm: 6, md: 0 }}
    >
      {/* ── Badge ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <Box
          display="inline-flex"
          alignItems="center"
          gap="6px"
          bg="#E8F5E9"
          color="#1B5E20"
          fontSize="0.75rem"
          fontWeight="700"
          px="16px"
          py="6px"
          borderRadius="999px"
          letterSpacing="0.06em"
          textTransform="uppercase"
          border="1px solid rgba(46,125,50,0.2)"
          mb={{ base: 6, md: 2 }}
        >
           Cartilha Educativa — EducaFito
        </Box>
      </motion.div>

      {/* ── BeforeAfterSlider — comparação fotográfica ── */}
      <Box
        w="full"
        maxW={{ base: "480px", md: "420px" }}
        mx="auto"
        mb={{ base: 8, md: 2 }}
      >
        <BeforeAfterSlider
          beforeImage={data.imageComparison.before.imageSrc}
          afterImage={data.imageComparison.after.imageSrc}
          beforeObjectPosition="100% center"
          afterObjectPosition="0% center"
          beforeLabel={data.imageComparison.before.label}
          beforeLabelMobile="Cultivo saudável"
          afterLabel={data.imageComparison.after.label}
          altText={data.imageComparison.altText}
        />
        <Text
          mt={{ base: 2, md: 1 }}
          fontSize="xs"
          color="gray.500"
          fontWeight="normal"
          textAlign="center"
        >
          {data.imageComparison.before.imageCredit} ·{" "}
          {data.imageComparison.after.imageCredit}
        </Text>
      </Box>

      {/* ── Title ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.22 }}
        style={{ width: "100%" }}
      >
        <Text
          as="h1"
          fontSize={{
            base: "clamp(2rem, 5vw, 3rem)",
            md: "clamp(2rem, 4vw, 2.5rem)",
          }}
          fontWeight="900"
          lineHeight="1.1"
          color="#1B5E20"
          mb={{ base: 3, md: 2 }}
          letterSpacing="-0.02em"
        >
          {titleLines.map((line, i) => {
            if (!line.includes(data.highlight)) {
              return (
                <span key={i}>
                  {line}
                  {i < titleLines.length - 1 && <br />}
                </span>
              );
            }
            const parts = line.split(data.highlight);
            return (
              <span key={i}>
                {parts[0]}
                <Text
                  as="span"
                  bgGradient="to-r"
                  gradientFrom="#F57F17"
                  gradientTo="#FBC02D"
                  bgClip="text"
                >
                  {data.highlight}
                </Text>
                {parts[1]}
                {i < titleLines.length - 1 && <br />}
              </span>
            );
          })}
        </Text>
      </motion.div>

      {/* ── Subtitle ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.3 }}
        style={{ width: "100%" }}
      >
        <Text
          fontSize="1rem"
          color="gray.700"
          lineHeight="1.6"
          maxW="440px"
          mx="auto"
          mb={{ base: 5, md: 2 }}
        >
          {data.subtitle}
        </Text>
      </motion.div>

      {/* ── Persona ── */}
      <Box w="full" maxW="480px" mx="auto">
        <PersonaGreeting />
      </Box>
    </VStack>
  );
}

/* ─── Pilares de aprendizado — grid exclusivo da Página 02 ──────────────────
   Renderiza 4 cards semânticos com badges arredondados e título.
──────────────────────────────────────────────────────────────────────────── */

const PILARES = [
  {
    icon: Leaf,
    label: "O que é Fitossanidade?",
    desc: "A ciência que cuida da saúde das plantas e garante colheitas saudáveis.",
  },
  {
    icon: Bug,
    label: "O que são Pragas Agrícolas?",
    desc: "Organismos que atacam plantas e causam perdas na produção de alimentos.",
  },
  {
    icon: MapPin,
    label: "Casos Reais da Região Norte",
    desc: "Pragas agrícolas e doenças que já afetaram cultivos agrícolas do Amapá e da Amazônia.",
  },
  {
    icon: ShieldCheck,
    label: "Como Proteger e Evitar",
    desc: "Técnicas e boas práticas para prevenir e controlar pragas agrícolas com segurança.",
  },
] as const;

function MouthpartCard({
  card,
  isSelected,
  onSelect,
}: {
  card: PageMouthpartsData["mouthparts"][number];
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <Box
        onClick={onSelect}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        textAlign="left"
        w="100%"
        h="100%"
        p={{ base: 3, sm: 4 }}
        bg={isSelected ? "#E8F5E9" : "white"}
        border="2px solid"
        borderColor={isSelected ? "#2E7D32" : "green.100"}
        borderRadius="18px"
        boxShadow={isSelected ? "0 8px 22px rgba(46,125,50,0.18)" : "sm"}
        transition="all 0.2s ease"
        cursor="pointer"
        _hover={{ borderColor: "green.400" }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect();
          }
        }}
      >
        <Box
          position="relative"
          overflow="hidden"
          borderRadius="14px"
          h={{ base: "150px", sm: "175px" }}
          bg="green.50"
          mb={3}
        >
          <Image
            src={card.imageSrc}
            alt={card.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
          <Box
            position="absolute"
            inset={0}
            bg="linear-gradient(180deg, transparent 45%, rgba(27,94,32,0.85) 100%)"
          />
          <Text
            position="absolute"
            bottom={2}
            left={3}
            right={3}
            color="white"
            fontSize="0.72rem"
            fontWeight="700"
          >
            {card.id === "chewing"
              ? "Inseto mastigador"
              : "Pulgão sugando a seiva"}
          </Text>
        </Box>

        <Text fontSize={{ base: "1rem", sm: "1.1rem" }} fontWeight="800" color="#1B5E20" mb={2}>
          {card.name}
        </Text>
        <Text fontSize="0.82rem" color="gray.700" lineHeight="1.55" mb={2}>
          <Text as="strong" color="#2E7D32">Como funciona: </Text>
          {card.howItWorks}
        </Text>
        <Text fontSize="0.82rem" color="gray.700" lineHeight="1.55" mb={2}>
          <Text as="strong" color="#2E7D32">Dano na planta: </Text>
          {card.plantDamage}
        </Text>
        <Text fontSize="0.82rem" color="gray.700" lineHeight="1.55">
          <Text as="strong" color="#2E7D32">Exemplos: </Text>
          {card.examples.join(" e ")}
        </Text>
        <Text fontSize="11px" color="gray.500" mt={1}>
          {card.imageCredit}
        </Text>
      </Box>
    </motion.div>
  );
}

export function PageMouthparts({ data }: { data: PageMouthpartsData }) {
  const [selectedId, setSelectedId] =
    useState<PageMouthpartsData["mouthparts"][number]["id"]>("chewing");
  const selectedCard = data.mouthparts.find((card) => card.id === selectedId);
  const tipText =
    selectedId === "chewing"
      ? "Viu folha cortada, com buracos ou bordas roídas? Provavelmente foi um inseto mastigador, como formigas ou lagartas!"
      : "Viu folha amarelada, enrolada ou murcha sem nenhum buraco? Fique de olho: pode ser um picador-sugador, como pulgões ou mosca-branca!";

  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        Como os insetos se <Highlight>alimentam</Highlight> das plantas?
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      <Text
        fontSize="0.78rem"
        fontWeight="700"
        color="green.700"
        textAlign="center"
        mb={3}
      >
        Clique em um cartão para destacar o jeito de atacar da praga agrícola.
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 4, md: 5 }}>
        {data.mouthparts.map((card) => (
          <MouthpartCard
            key={card.id}
            card={card}
            isSelected={card.id === selectedId}
            onSelect={() => setSelectedId(card.id)}
          />
        ))}
      </SimpleGrid>

      <AnimatePresence mode="wait">
        {selectedCard && (
          <motion.div
            key={selectedCard.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <Callout variant="yellow" title="Dica da Dona Fito" mt={5}>
              {tipText}
            </Callout>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

function PillarGrid({ onGoTo }: { onGoTo: (pageIndex: number) => void }) {
  const pageByLabel: Record<(typeof PILARES)[number]["label"], number> = {
    "O que é Fitossanidade?": 2,
    "O que são Pragas Agrícolas?": 3,
    "Casos Reais da Região Norte": 15,
    "Como Proteger e Evitar": 14,
  };

  return (
    <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3} mt={1}>
      {PILARES.map((p, i) => (
        <motion.div
          key={p.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
            delay: 0.12 + i * 0.07,
          }}
        >
          <Box
            bg="green.50"
            border="1.5px solid"
            borderColor="green.200"
            borderRadius="xl"
            p={4}
            display="flex"
            alignItems="flex-start"
            gap={3}
            h="full"
            cursor="pointer"
            transition="all 0.2s ease"
            _hover={{
              bg: "green.100",
              borderColor: "green.400",
              transform: "translateY(-2px)",
              boxShadow: "sm",
            }}
            onClick={() => onGoTo(pageByLabel[p.label])}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onGoTo(pageByLabel[p.label]);
              }
            }}
          >
            <Box
              w="40px"
              h="40px"
              borderRadius="full"
              bg="green.50"
              color="green.700"
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexShrink={0}
              aria-hidden="true"
            >
              <p.icon size={20} strokeWidth={2.2} />
            </Box>

            <Box flex="1" minW={0}>
              <Text
                fontSize={{ base: "0.8rem", sm: "0.83rem" }}
                fontWeight="700"
                color="#1a2e1a"
                lineHeight="1.35"
                mb="4px"
              >
                {p.label}
              </Text>
              <Text
                fontSize={{ base: "0.74rem", sm: "0.77rem" }}
                color="#555"
                lineHeight="1.55"
              >
                {p.desc}
              </Text>
            </Box>
          </Box>
        </motion.div>
      ))}
    </SimpleGrid>
  );
}

/* ─── PageContent ────────────────────────────────────────────────────────── */

export function PageContent({
  data,
  onGoTo,
}: {
  data: PageContentData;
  onGoTo: (pageIndex: number) => void;
}) {
  /* Layout especial para a Página 02 — Apresentação */
  if (data.id === "p2") {
    return (
      <Box>
        <Box mt={2}>
          <SectionBadge>{data.badgeLabel}</SectionBadge>
        </Box>

        {/* Título principal */}
        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>

        {/* Único balão da Dona Fito — fala do topCallout */}
        {data.topCallout && (
          <Box mb={5}>
            <MascotSpeech
              speech={data.topCallout.text}
              avatarSide="left"
              variant="default"
              delay={0.15}
            />
          </Box>
        )}

        {/* Texto de introdução */}
        <LeadText>{data.leadText}</LeadText>

        {/* Grid dos 4 pilares do aprendizado */}
        <PillarGrid onGoTo={onGoTo} />
      </Box>
    );
  }

  /* Layout exclusivo para a Página 03 — O que é Fitossanidade? */
  if (data.id === "p3") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>

        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>

        <LeadText>{data.leadText}</LeadText>

        <FitossanidadeFlipCards />

        {data.callouts && <CalloutList callouts={data.callouts} startMt={5} />}
      </Box>
    );
  }

  /* Layout exclusivo para a Página 05 — A fábrica de comida */
  if (data.id === "p5") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>

        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>

        <LeadText>{data.leadText}</LeadText>

        <PlantProcessFlow />

        {data.midSectionHeading && (
          <>
            <Divider />
            <SectionHeading>{data.midSectionHeading}</SectionHeading>
            {data.midSectionText && <LeadText>{data.midSectionText}</LeadText>}
          </>
        )}

        {data.callouts && <CalloutList callouts={data.callouts} startMt={5} />}
      </Box>
    );
  }

  /* Layout exclusivo para a Página 09 — Plantas invasoras */
  if (data.id === "p9") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>

        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>

        <LeadText>{data.leadText}</LeadText>

        {data.invasiveCards && (
          <InvasivePlantGallery items={data.invasiveCards} />
        )}

        {data.midSectionHeading && (
          <>
            <Divider />
            <SectionHeading>{data.midSectionHeading}</SectionHeading>
            {data.midSectionText && <LeadText>{data.midSectionText}</LeadText>}
          </>
        )}

        {data.callouts && <CalloutList callouts={data.callouts} />}
      </Box>
    );
  }

  /* Layout exclusivo para a Página 10 — Aliados da roça */
  if (data.id === "p10") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>

        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>

        <LeadText>{data.leadText}</LeadText>

        {data.allyCards && <AllyGallery items={data.allyCards} />}

        {data.midSectionHeading && (
          <>
            <Divider />
            <SectionHeading>{data.midSectionHeading}</SectionHeading>
            {data.midSectionText && <LeadText>{data.midSectionText}</LeadText>}
          </>
        )}

        {data.callouts && <CalloutList callouts={data.callouts} />}
      </Box>
    );
  }

  /* Layout padrão para todas as demais páginas de conteúdo */
  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>

      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
        {data.titleSuffix}
      </PageTitle>

      {data.topCallout && (
        <Callout
          variant={data.topCallout.variant}
          title={data.topCallout.title}
          mt={0}
        >
          {data.topCallout.text}
        </Callout>
      )}

      <LeadText>{data.leadText}</LeadText>

      {data.imageCards && <IconCardsGrid cards={data.imageCards} />}

      {data.midSectionHeading && (
        <>
          <Divider />
          <SectionHeading>{data.midSectionHeading}</SectionHeading>
          {data.midSectionText && <LeadText>{data.midSectionText}</LeadText>}
        </>
      )}

      {data.callouts && <CalloutList callouts={data.callouts} />}
    </Box>
  );
}

export function PageLapbook({ data }: { data: PageLapbookData }) {
  /* ── Layout exclusivo da Página 15 — O Escudo Protetor ── */
  if (data.id === "p15") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>

        {/* Cabeçalho com título e subtítulo da página */}
        <LapbookHeader
          badge={data.lapbookBadge}
          title={data.lapbookTitle}
          subtitle={data.lapbookSubtitle}
        />

        {/* Instrução pedagógica sem repetir a mascote do callout final */}
        <Box mb={5}>
          <HStack
            align="flex-start"
            gap={3}
            bg="yellow.50"
            border="1px solid"
            borderColor="yellow.200"
            borderRadius="16px"
            p={{ base: 4, sm: 5 }}
          >
            <Lightbulb
              size={26}
              strokeWidth={2}
              color="#F57C00"
              aria-hidden="true"
            />
            <Box>
              <Text
                fontSize="0.72rem"
                fontWeight="900"
                letterSpacing="0.08em"
                textTransform="uppercase"
                color="orange.800"
                mb={1}
              >
                Reflita · Desafio fitossanitário
              </Text>
              <Text fontSize="0.88rem" color="gray.700" lineHeight="1.65">
                Agora é a sua vez de praticar! Classifique cada ação abaixo em{" "}
                <Text as="strong" color="#2E7D32">
                  Prática Segura
                </Text>{" "}
                ou{" "}
                <Text as="strong" color="#BF360C">
                  Risco Fitossanitário
                </Text>
                . Você pode clicar ou arrastar os cartões!
              </Text>
            </Box>
          </HStack>
        </Box>

        {/* Atividade central de classificação */}
        <DragAndDropSorter
          safeLabel="Práticas Seguras"
          riskLabel="Riscos Fitossanitários"
        />

        {/* Callout final — Joaninha reforça a mensagem */}
        {data.callouts && (
          <Box mt={5}>
            <CalloutList
              callouts={data.callouts}
              avatarSrc="/assets/joaninha_corpo_todo.webp"
              avatarAlt="Joaninha"
              avatarObjectPosition="50% 18%"
            />
          </Box>
        )}
      </Box>
    );
  }

  return null;
}

/**
 * PAGINA 05 — GALERIA DE PRAGAS COM MODAIS
 *
 * Este componente e intencionalmente "burro" em relacao ao modal:
 * ele apenas renderiza o grid e repassa o callback onSelectItem para cima.
 * O DialogRoot reside em page.tsx, fora do PageTransitionWrapper, para
 * escapar do stacking context criado por filter + transform.
 */
export function PagePestGallery({
  data,
  onSelectItem,
}: {
  data: PagePestGalleryData;
  onSelectItem: (
    item: import("../../data/cartilha-data").PestGalleryItemData,
    index: number,
  ) => void;
}) {
  return (
    <Box>
      <SectionBadge mb={2}>{data.badgeLabel}</SectionBadge>

      <PageTitle mb={1}>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
        {data.titleSuffix}
      </PageTitle>

      <LeadText mb={3}>{data.leadText}</LeadText>

      <PestModalGallery
        items={data.pestGalleryItems}
        onSelectItem={onSelectItem}
      />

      {data.callouts && <CalloutList callouts={data.callouts} compact />}
    </Box>
  );
}

export function PageHotspot({ data }: { data: PageHotspotData }) {
  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>

      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
        {data.titleSuffix}
      </PageTitle>

      {/* Banner instrutivo com ícone de lupa */}
      <Box
        bg="linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)"
        borderRadius="16px"
        p="14px 20px"
        mb={4}
        display="flex"
        alignItems="center"
        gap={3}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          w="120px"
          h="120px"
          borderRadius="50%"
          bg="rgba(255,255,255,0.05)"
          right="-30px"
          top="-40px"
          aria-hidden="true"
        />
        <Box
          w="36px"
          h="36px"
          borderRadius="50%"
          bg="#FBC02D"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexShrink={0}
          boxShadow="0 2px 8px rgba(0,0,0,0.25)"
        >
          <Microscope
            size={20}
            strokeWidth={2}
            color="#1B5E20"
            aria-hidden="true"
          />
        </Box>
        <Text
          fontSize="0.82rem"
          color="white"
          lineHeight="1.55"
          fontWeight="500"
          position="relative"
          zIndex={1}
        >
          {data.leadText}
        </Text>
      </Box>

      {/* Grade de grupos — 2 colunas x 3 linhas */}
      <ImageDiscoveryHotspotGrid items={data.items} />

      {data.callouts && <CalloutList callouts={data.callouts} startMt={4} />}
    </Box>
  );
}

const PRAGA_STAT_CARDS = [
  {
    front: "Perdas Mundiais (FAO)",
    back: "40% das colheitas perdidas por pragas agrícolas",
    icon: BarChart3,
    bg: "green.500",
  },
  {
    front: "Prejuízo Econômico",
    back: "Prejuízo de bilhões de reais por ano no Brasil",
    icon: Coins,
    bg: "orange.400",
  },
  {
    front: "Risco Ambiental",
    back: "Ameaça ao ecossistema local por espécies invasoras",
    icon: TreePine,
    bg: "green.800",
  },
] as const;

function PragaStatRevealCard({
  card,
}: {
  card: (typeof PRAGA_STAT_CARDS)[number];
}) {
  const [revealed, setRevealed] = useState(false);
  const Icon = card.icon;

  return (
    <Box
      h="150px"
      cursor="pointer"
      position="relative"
      style={{ perspective: "1000px" }}
      onClick={() => setRevealed((current) => !current)}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      role="button"
      tabIndex={0}
      aria-label={`${card.front}: ${revealed ? card.back : "revelar informação"}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setRevealed((current) => !current);
        }
      }}
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        animate={{ rotateY: revealed ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden" }}
          bg={card.bg}
          color="white"
          borderRadius="18px"
          p={5}
          display="flex"
          flexDir="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 5px 16px rgba(46,125,50,0.18)"
        >
          <Icon size={28} strokeWidth={2.1} aria-hidden="true" />
          <Text mt={3} fontSize="0.9rem" fontWeight="800" lineHeight="1.25">
            {card.front}
          </Text>
        </Box>
        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          bg={card.bg}
          color="white"
          borderRadius="18px"
          p={5}
          display="flex"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 5px 16px rgba(46,125,50,0.18)"
        >
          <Text fontSize="0.92rem" fontWeight="800" lineHeight="1.45">
            {card.back}
          </Text>
        </Box>
      </motion.div>
    </Box>
  );
}

function PragaImpactImage({
  imageUrl,
  title,
}: {
  imageUrl: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <Box
      position="relative"
      minH={{ base: "150px", md: "170px" }}
      borderRadius="lg"
      overflow="hidden"
      border="1px solid"
      borderColor="green.200"
      boxShadow="sm"
      bg="green.50"
    >
      {!hasError ? (
        <Image
          src={imageUrl}
          alt={`Fotografia ilustrativa: ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
          onError={() => setHasError(true)}
        />
      ) : (
        <Box
          h="full"
          minH={{ base: "150px", md: "170px" }}
          display="flex"
          flexDir="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          px={5}
          bgGradient="linear(to-br, green.50, yellow.50)"
        >
          <Text fontSize="2rem" aria-hidden="true">
            🌱
          </Text>
          <Text mt={2} fontSize="0.72rem" fontWeight="700" color="green.800">
            Fotografia de campo em breve
          </Text>
          <Text mt={1} fontSize="0.65rem" color="green.700">
            Imagem ilustrativa do impacto
          </Text>
        </Box>
      )}
    </Box>
  );
}

function PragaImpactAccordion({
  impacts,
}: {
  impacts: PageImpactData["impacts"];
}) {
  const [openImpact, setOpenImpact] = useState<number | null>(null);

  return (
    <VStack gap={3} align="stretch">
      {impacts.map((item, index) => {
        const isOpen = openImpact === index;

        return (
          <Box
            key={item.title}
            border="1px solid"
            borderColor={isOpen ? "green.400" : "green.100"}
            borderRadius="16px"
            bg={isOpen ? "green.50" : "white"}
            overflow="hidden"
            transition="all 0.2s ease"
          >
            <Box
              as="button"
              w="full"
              display="flex"
              alignItems="center"
              gap={{ base: 3, sm: 4 }}
              p={{ base: "14px 16px", sm: "16px 20px" }}
              textAlign="left"
              cursor="pointer"
              onClick={() => setOpenImpact(isOpen ? null : index)}
              aria-expanded={isOpen}
              _hover={{ bg: "green.50" }}
            >
              <Box
                w="44px"
                h="44px"
                borderRadius="12px"
                bg="green.600"
                color="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
                fontSize="1.1rem"
                fontWeight="800"
              >
                {index + 1}
              </Box>
              <Text
                flex="1"
                fontWeight="700"
                fontSize="0.9rem"
                color="green.900"
              >
                {item.title}
              </Text>
              <Text color="green.700" fontSize="1.2rem" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </Text>
            </Box>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <Box px={{ base: 4, sm: 5 }} pb={4} pl={{ base: 4, sm: 5 }}>
                    <SimpleGrid
                      columns={{ base: 1, md: 2 }}
                      gap={{ base: 3, md: 5 }}
                      alignItems="center"
                    >
                      <Text
                        fontSize="md"
                        fontWeight="500"
                        color="gray.900"
                        lineHeight="1.6"
                      >
                        {item.desc}
                      </Text>
                      <Box>
                        <PragaImpactImage
                          imageUrl={item.imageSrc}
                          title={item.title}
                        />
                        {item.imageCredit && (
                          <Text
                            mt={1}
                            fontSize="0.65rem"
                            color="gray.600"
                            textAlign="center"
                          >
                            {item.imageCredit}
                          </Text>
                        )}
                      </Box>
                    </SimpleGrid>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
          </Box>
        );
      })}
    </VStack>
  );
}

function AttackTypeFlipCard({
  card,
}: {
  card: PageImpactData["statCards"][number];
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Box
      h="155px"
      cursor="pointer"
      position="relative"
      style={{ perspective: "1000px" }}
      onClick={() => setRevealed((current) => !current)}
      role="button"
      tabIndex={0}
      aria-label={`${card.stat}: ${revealed ? card.label : "revelar detalhes"}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setRevealed((current) => !current);
        }
      }}
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        animate={{ rotateY: revealed ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden" }}
          bg={card.gradient}
          color="white"
          borderRadius="18px"
          p={4}
          display="flex"
          flexDir="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 5px 16px rgba(46,125,50,0.18)"
        >
          {card.icon && (
            <Icon
              as={card.icon}
              boxSize={10}
              strokeWidth={2.5}
              color="white"
              mb={3}
            />
          )}
          <Text fontSize="1.5rem" fontWeight="900" lineHeight="1">
            {card.stat}
          </Text>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap="6px"
            bg="whiteAlpha.25"
            px={3}
            py={1}
            borderRadius="full"
            mt={2}
            style={{ backdropFilter: "blur(4px)" }}
          >
            <Eye size={12} className="shrink-0" aria-hidden="true" />
            <Text
              fontSize="0.7rem"
              fontWeight="bold"
              color="white"
              letterSpacing="wide"
            >
              CLIQUE PARA REVELAR
            </Text>
          </Box>
        </Box>
        <Box
          position="absolute"
          inset={0}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          bg={card.gradient}
          color="white"
          borderRadius="18px"
          p={3}
          display="flex"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          boxShadow="0 5px 16px rgba(46,125,50,0.18)"
        >
          <Text fontSize="0.78rem" fontWeight="600" lineHeight="1.4" px={2}>
            {card.label}
          </Text>
        </Box>
      </motion.div>
    </Box>
  );
}

function AttackSymptomImage({
  imageUrl,
  title,
}: {
  imageUrl: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <Box
      position="relative"
      minH={{ base: "150px", md: "180px" }}
      borderRadius="md"
      overflow="hidden"
      border="1px solid"
      borderColor="green.200"
      boxShadow="sm"
      bg="green.50"
    >
      {!hasError ? (
        <Image
          src={imageUrl}
          alt={`Fotografia de campo: ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
          onError={() => setHasError(true)}
        />
      ) : (
        <Box
          minH={{ base: "150px", md: "180px" }}
          h="full"
          display="flex"
          flexDir="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          px={5}
          bgGradient="linear(to-br, green.50, yellow.50)"
        >
          <Text fontSize="2rem" aria-hidden="true">
            🌿
          </Text>
          <Text mt={2} fontSize="0.72rem" fontWeight="700" color="green.800">
            Fotografia de campo em breve
          </Text>
          <Text mt={1} fontSize="0.65rem" color="green.700">
            Imagem ilustrativa do sintoma
          </Text>
        </Box>
      )}
    </Box>
  );
}

function AttackSymptomAccordion({
  impacts,
}: {
  impacts: PageImpactData["impacts"];
}) {
  const [openImpact, setOpenImpact] = useState<number | null>(null);

  return (
    <VStack gap={3} align="stretch">
      {impacts.map((item, index) => {
        const isOpen = openImpact === index;

        return (
          <Box
            key={item.title}
            border="1px solid"
            borderColor={isOpen ? "green.400" : "green.100"}
            borderRadius="16px"
            bg={isOpen ? "green.50" : "white"}
            overflow="hidden"
            transition="all 0.2s ease"
          >
            <Box
              as="button"
              w="full"
              display="flex"
              alignItems="center"
              gap={3}
              p={{ base: "14px 16px", sm: "16px 20px" }}
              textAlign="left"
              cursor="pointer"
              onClick={() => setOpenImpact(isOpen ? null : index)}
              aria-expanded={isOpen}
              _hover={{ bg: "green.50" }}
            >
              <Box
                w="42px"
                h="42px"
                borderRadius="12px"
                bg="green.600"
                color="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
                fontSize="1.1rem"
                fontWeight="800"
              >
                {index + 1}
              </Box>
              <Text
                flex="1"
                fontWeight="700"
                fontSize="0.88rem"
                color="green.900"
              >
                {item.title}
              </Text>
              <Text color="green.700" fontSize="1.2rem" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </Text>
            </Box>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <Box px={{ base: 4, sm: 5 }} pb={4}>
                    <SimpleGrid
                      columns={{ base: 1, md: 2 }}
                      gap={{ base: 3, md: 5 }}
                      alignItems="center"
                    >
                      <Box>
                        <Text fontSize="1.1rem" mb={2} aria-hidden="true">
                          {""}
                        </Text>
                        <Text
                          fontSize="0.8rem"
                          color="gray.700"
                          lineHeight="1.6"
                        >
                          {item.desc}
                        </Text>
                      </Box>
                      <Box>
                        <AttackSymptomImage
                          imageUrl={item.imageSrc}
                          title={item.title}
                        />
                        {item.imageCredit && (
                          <Text
                            mt={1}
                            fontSize="xs"
                            color="gray.500"
                            textAlign="right"
                          >
                            {item.imageCredit}
                          </Text>
                        )}
                      </Box>
                    </SimpleGrid>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
          </Box>
        );
      })}
    </VStack>
  );
}

function AttackInteractivePage({ data }: { data: PageImpactData }) {
  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      {data.pestGroups && (
        <SimpleGrid columns={{ base: 2, sm: 4 }} gap={2} mb={5}>
          {data.pestGroups.map((group) => (
            <Box
              key={group}
              bg="green.50"
              border="1px solid"
              borderColor="green.100"
              borderRadius="lg"
              px={2}
              py={3}
              textAlign="center"
            >
              <Text
                fontSize={{ base: "0.68rem", sm: "0.75rem" }}
                fontWeight="700"
                color="green.800"
                lineHeight="1.25"
              >
                {group}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      )}

      <Text
        fontSize="0.78rem"
        fontWeight="600"
        color="green.700"
        textAlign="center"
        mb={3}
      >
        Clique em cada tipo de ataque e sintoma para investigar como as pragas agrícolas
        danificam as plantas!
      </Text>
      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={{ base: 3, sm: 4 }} mb={7}>
        {data.statCards.map((card) => (
          <AttackTypeFlipCard key={card.stat} card={card} />
        ))}
      </SimpleGrid>

      <SectionHeading>Principais impactos</SectionHeading>
      <AttackSymptomAccordion impacts={data.impacts} />
    </Box>
  );
}

function PragaAgricolaInteractivePage({ data }: { data: PageImpactData }) {
  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      <Text
        fontSize="0.78rem"
        fontWeight="600"
        color="green.700"
        textAlign="center"
        mb={3}
      >
        Clique nas estatísticas do topo para revelar os números e selecione os
        impactos para explorar!
      </Text>
      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={{ base: 3, sm: 4 }} mb={7}>
        {PRAGA_STAT_CARDS.map((card) => (
          <PragaStatRevealCard key={card.front} card={card} />
        ))}
      </SimpleGrid>

      <SectionHeading>Principais impactos</SectionHeading>
      <PragaImpactAccordion impacts={data.impacts} />
    </Box>
  );
}

export function PageImpact({ data }: { data: PageImpactData }) {
  if (data.id === "p4") {
    return <PragaAgricolaInteractivePage data={data} />;
  }
  if (data.id === "p11") {
    return <AttackInteractivePage data={data} />;
  }

  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      <SimpleGrid
        columns={{ base: 1, sm: 2, md: 3 }}
        gap={{ base: 3, sm: 4 }}
        my={6}
      >
        {data.statCards.map((card) => (
          <Box
            key={card.stat}
            bg={card.gradient}
            borderRadius="18px"
            p="22px 20px"
            position="relative"
            overflow="hidden"
          >
            <Box
              position="absolute"
              w="80px"
              h="80px"
              borderRadius="50%"
              bg="rgba(255,255,255,0.08)"
              bottom="-20px"
              right="-20px"
              aria-hidden="true"
            />
            <Box
              w="40px"
              h="40px"
              mb={2}
              mx="auto"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              {card.icon ? (
                <Icon as={card.icon} boxSize={8} color="white" />
              ) : card.imageSrc ? (
                <Image
                  src={card.imageSrc}
                  alt={card.label}
                  width={40}
                  height={40}
                  style={{
                    objectFit: "contain",
                    width: "100%",
                    height: "100%",
                  }}
                />
              ) : null}
            </Box>
            <Text
              fontSize="1.8rem"
              fontWeight="900"
              lineHeight="1"
              mb={1}
              color={card.textColor}
            >
              {card.stat}
            </Text>
            <Text
              fontSize="0.78rem"
              fontWeight="600"
              opacity={0.9}
              lineHeight="1.4"
              color={card.textColor}
            >
              {card.label}
            </Text>
          </Box>
        ))}
      </SimpleGrid>

      <SectionHeading>Principais impactos</SectionHeading>
      <VStack gap={3} align="stretch">
        {data.impacts.map((item) => (
          <HStack
            key={item.title}
            bg="white"
            border="1px solid rgba(46,125,50,0.14)"
            borderRadius="16px"
            p={{ base: "14px 16px", sm: "16px 20px" }}
            gap={{ base: 3, sm: 4 }}
            align="flex-start"
            _hover={{
              borderColor: "#66BB6A",
              boxShadow: "0 4px 24px rgba(46,125,50,0.12)",
            }}
            transition="all 0.25s ease"
          >
            <Box
              w="44px"
              h="44px"
              borderRadius="12px"
              bg="linear-gradient(135deg, #2E7D32, #66BB6A)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexShrink={0}
              p="8px"
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                width={28}
                height={28}
                style={{
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </Box>
            <Box>
              <Text fontWeight="700" fontSize="0.9rem" color="#1B5E20" mb={1}>
                {item.title}
              </Text>
              <Text fontSize="0.78rem" color="gray.600" lineHeight="1.5">
                {item.desc}
              </Text>
            </Box>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}

export function PageAlert({ data }: { data: PageAlertData }) {
  if (data.id === "p12") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>
        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
        </PageTitle>
        <LeadText>{data.leadText}</LeadText>
        <BorderInvestigationCases data={data} />
      </Box>
    );
  }

  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      <Box
        role="alert"
        bg="linear-gradient(135deg, #B71C1C, #C62828)"
        color="white"
        borderRadius="18px"
        p={{ base: "20px 18px", sm: 6 }}
        my={6}
        display="flex"
        gap={{ base: 3, sm: 4 }}
        alignItems="flex-start"
        boxShadow="0 8px 24px rgba(198,40,40,0.3)"
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          w="200px"
          h="200px"
          borderRadius="50%"
          bg="rgba(255,255,255,0.05)"
          top="-80px"
          right="-60px"
          aria-hidden="true"
        />
        <Box
          w={{ base: "36px", sm: "48px" }}
          h={{ base: "36px", sm: "48px" }}
          flexShrink={0}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Image
            src={data.alertImageSrc}
            alt={data.alertTitle}
            width={48}
            height={48}
            style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </Box>
        <Box flex="1" minW={0}>
          <Text
            fontSize={{ base: "0.9rem", sm: "1rem" }}
            fontWeight="800"
            mb={1}
          >
            {data.alertTitle}
          </Text>
          <Text
            fontSize={{ base: "0.82rem", sm: "0.85rem" }}
            lineHeight="1.65"
            opacity={0.93}
          >
            {data.alertText}
          </Text>
        </Box>
      </Box>

      {data.callouts && <CalloutList callouts={data.callouts} />}
    </Box>
  );
}

const RESEARCH_STATION_IMPACTS = [
  "Ajuda agricultores a produzir mais e com segurança, usando variedades adaptadas ao clima e às pragas agrícolas da Amazônia.",
  "Forma profissionais e cria conhecimento para resolver problemas fitossanitários específicos de cada comunidade.",
  "Prepara técnicos para reconhecer pragas agrícolas no campo e aplicar práticas de manejo sustentável.",
  "Protege a biodiversidade do Amapá ao estudar espécies nativas, pragas agrícolas e aliados naturais.",
  "Entrega diagnósticos confiáveis para que o agricultor escolha o tratamento correto e evite desperdícios.",
  "Integra ensino, pesquisa e extensão em fitossanidade e produção vegetal, contribuindo para o diagnóstico, o manejo sustentável e a produção no Amapá.",
  "A curiosidade de hoje pode virar a pesquisa que protegerá os cultivos agrícolas de amanhã. Ciência também começa na escola!",
];

function StationPhoto({
  src,
  alt,
  isStudent,
  imageFit = "cover",
}: {
  src: string;
  alt: string;
  isStudent: boolean;
  imageFit?: "cover" | "contain";
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <Box
        h="full"
        w="full"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg={isStudent ? "yellow.100" : "green.50"}
        fontSize="3.5rem"
        aria-label={`Ilustração de ${alt}`}
      >
        {isStudent ? (
          <Sprout size={56} strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Microscope size={56} strokeWidth={1.5} aria-hidden="true" />
        )}
      </Box>
    );
  }

  return (
    <Box position="relative" h="full" w="full">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{ objectFit: imageFit, width: "100%", height: "100%" }}
        onError={() => setHasError(true)}
      />
    </Box>
  );
}

function ResearchStations({ data }: { data: PageOrgaosData }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Box>
      <Text
        mb={4}
        px={3}
        py={2}
        borderRadius="full"
        bg="green.50"
        color="green.800"
        fontSize={{ base: "xs", sm: "0.78rem" }}
        fontWeight="800"
        textAlign="center"
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap={1.5}
      >
        <Microscope size={14} className="shrink-0" aria-hidden="true" />
        <Box as="span">
          Clique em cada estação científica para descobrir o que os
          pesquisadores fazem!
        </Box>
      </Text>

      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        gap={4}
        alignItems="start"
      >
        {data.items.map((station, index) => {
          const isExpanded = expandedIndex === index;
          const isStudent = index === data.items.length - 1;
          const creditParts = station.credit?.match(
            /^(.*?)(\(CC BY(?:-SA)? [0-9.]+\))$/,
          );

          return (
            <Box
              key={station.name}
              onClick={() => setExpandedIndex(isExpanded ? null : index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setExpandedIndex(isExpanded ? null : index);
                }
              }}
              w="100%"
              textAlign="left"
              cursor="pointer"
              overflow="hidden"
              borderRadius={{ base: "md", sm: "18px" }}
              border="1px solid"
              borderColor={
                isExpanded
                  ? "green.500"
                  : isStudent
                    ? "yellow.300"
                    : "green.200"
              }
              bg={isStudent ? "yellow.50" : "white"}
              boxShadow={isExpanded ? "0 8px 24px rgba(46,125,50,0.16)" : "sm"}
              _hover={{ transform: "translateY(-3px)", shadow: "md" }}
              transition="all 0.25s ease"
              display="flex"
              flexDirection="column"
              minH={{ base: "auto", md: "268px" }}
            >
              <Box
                h="140px"
                w="100%"
                position="relative"
                overflow="hidden"
                borderTopRadius="lg"
                bg={
                  isStudent
                    ? "yellow.100"
                    : station.imageFit === "contain"
                      ? "white"
                      : "green.50"
                }
              >
                {!isStudent && (
                  <Box
                    position="absolute"
                    inset={station.imageFit === "contain" ? "16px 16px 42px" : 0}
                  >
                    <StationPhoto
                      src={station.imageSrc}
                      alt={station.name}
                      isStudent={false}
                      imageFit={station.imageFit}
                    />
                  </Box>
                )}
                {isStudent && (
                  <Box
                    position="absolute"
                    inset="0"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    bg="rgba(255,193,7,0.28)"
                  >
                    <Avatar
                      src="/assets/dona_fito_meio_corpo.webp"
                      alt="Dona Fito"
                    />
                  </Box>
                )}
                <Box
                  position="absolute"
                  left={3}
                  bottom={3}
                  px={2}
                  py={1}
                  borderRadius="full"
                  bg={isStudent ? "yellow.500" : "green.700"}
                  color={isStudent ? "yellow.950" : "white"}
                  fontSize="0.62rem"
                  fontWeight="900"
                >
                  {isStudent ? (
                    <Box
                      as="span"
                      display="inline-flex"
                      alignItems="center"
                      gap={1.5}
                    >
                      <Sprout
                        size={13}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      Seu futuro na ciência
                    </Box>
                  ) : (
                    `ESTAÇÃO ${index + 1}`
                  )}
                </Box>
              </Box>

              {!isStudent && station.credit && (
                <Text
                  px={3}
                  mt={{ base: 0, sm: 1 }}
                  py={{ base: 1, sm: 0 }}
                  fontSize={{ base: "xs", sm: "11px" }}
                  color={{ base: "gray.700", sm: "gray.500" }}
                  lineHeight={{ base: "1.4", sm: "1.35" }}
                >
                  {creditParts ? (
                    <>
                      {creditParts[1]}
                      <Box as="span">{creditParts[2]}</Box>
                    </>
                  ) : (
                    station.credit
                  )}
                </Text>
              )}

              <Box
                p={{ base: 3.5, sm: 5 }}
                display="flex"
                flexDirection="column"
                flex="1"
              >
                <Flex align="center" justify="space-between" gap={3}>
                  <Text
                    minW={{ base: 0, sm: "auto" }}
                    fontWeight="800"
                    fontSize={{ base: "sm", sm: "0.95rem" }}
                    color={isStudent ? "yellow.900" : "green.900"}
                  >
                    {station.name}
                  </Text>
                  <Text
                    fontSize="1.1rem"
                    color="green.700"
                    flexShrink={{ base: 0, sm: 1 }}
                    aria-hidden="true"
                  >
                    {isExpanded ? "−" : "+"}
                  </Text>
                </Flex>
                <Text
                  mt={2}
                  fontSize={{ base: "sm", sm: "0.78rem" }}
                  color="gray.600"
                  lineHeight={{ base: "1.6", sm: "1.55" }}
                >
                  {station.desc}
                </Text>
                <Text
                  mt={3}
                  fontSize="xs"
                  fontWeight="800"
                  color="green.700"
                  display="inline-flex"
                  alignItems={{ base: "flex-start", sm: "center" }}
                  gap={1.5}
                  whiteSpace={{ base: "normal", sm: "nowrap" }}
                  lineHeight={{ base: "1.3", sm: "normal" }}
                  minW={{ base: 0, sm: "auto" }}
                >
                  {isExpanded ? (
                    <ChevronUp size={13} className="shrink-0" aria-hidden="true" />
                  ) : isStudent ? (
                    <Search size={13} className="shrink-0" aria-hidden="true" />
                  ) : (
                    <Microscope size={13} className="shrink-0" aria-hidden="true" />
                  )}
                  {isExpanded
                    ? "Clique para recolher"
                    : isStudent
                      ? "Clique para ver como participar"
                      : "Clique para explorar a estação"}
                </Text>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Box
                        mt={4}
                        pt={4}
                        borderTop="1px solid"
                        borderColor="green.100"
                      >
                        <Text
                          fontSize="0.7rem"
                          fontWeight="900"
                          color="green.800"
                          textTransform="uppercase"
                          display="inline-flex"
                          alignItems="center"
                          gap={1.5}
                          whiteSpace={{ base: "normal", sm: "nowrap" }}
                          lineHeight={{ base: "1.3", sm: "normal" }}
                        >
                          <FlaskConical
                            size={13}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          {isStudent ? "Como começar" : "O que fazem"}
                        </Text>
                        <Text
                          mt={1}
                          fontSize={{ base: "sm", sm: "0.78rem" }}
                          color="gray.700"
                          lineHeight={{ base: "1.6", sm: "1.55" }}
                        >
                          {station.details}
                        </Text>
                        {station.pillars && (
                          <VStack align="stretch" gap={2} mt={4}>
                            {station.pillars.map((pillar) => (
                              <Box key={pillar.title} bg="green.50" borderLeft="3px solid" borderColor="green.400" p={2.5} borderRadius="md">
                                <Text fontSize="0.7rem" fontWeight="900" color="green.800">
                                  {pillar.title}
                                </Text>
                                <Text mt={1} fontSize="0.75rem" color="gray.700" lineHeight="1.5">
                                  {pillar.text}
                                </Text>
                              </Box>
                            ))}
                          </VStack>
                        )}
                        <Text
                          mt={3}
                          fontSize="0.7rem"
                          fontWeight="900"
                          color="orange.800"
                          textTransform="uppercase"
                          display="inline-flex"
                          alignItems="center"
                          gap={1.5}
                          whiteSpace={{ base: "normal", sm: "nowrap" }}
                          lineHeight={{ base: "1.3", sm: "normal" }}
                        >
                          <Sprout
                            size={13}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          {isStudent
                            ? "Seu impacto no futuro"
                            : "Impacto no Amapá / Cultivos Agrícolas"}
                        </Text>
                        <Text
                          mt={1}
                          fontSize={{ base: "sm", sm: "0.78rem" }}
                          color="gray.700"
                          lineHeight={{ base: "1.6", sm: "1.55" }}
                        >
                          {station.impact ?? RESEARCH_STATION_IMPACTS[index]}
                        </Text>
                        {station.links && station.links.length > 0 && (
                          <Flex
                            wrap="wrap"
                            gap={2}
                            mt={4}
                            justify="flex-start"
                            w="full"
                            ml={0}
                          >
                            {station.links.map((link) => (
                              <Link
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => event.stopPropagation()}
                                display="inline-flex"
                                alignItems="center"
                                gap={1.5}
                                px={3}
                                py={1.5}
                                borderRadius="lg"
                                bg="green.50"
                                color="green.700"
                                border="1px solid"
                                borderColor="green.200"
                                fontSize="xs"
                                fontWeight="semibold"
                                _hover={{ bg: "green.100", borderColor: "green.300" }}
                              >
                                <ExternalLink size={13} aria-hidden="true" />
                                {link.label}
                              </Link>
                            ))}
                          </Flex>
                        )}
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}

const GUARDIAN_IMPACTS = [
  "Cria regras nacionais e coordena ações que reduzem o risco de entrada e disseminação de pragas agrícolas no país.",
  "Interrompe cargas ou produtos suspeitos em portos, aeroportos e fronteiras antes que cheguem às áreas de cultivo.",
  "Protege a produção do Amapá, fiscalizando o trânsito de plantas, sementes e frutos vindos de outras regiões.",
  "Garante que sementes e mudas saudáveis cheguem ao produtor, evitando doenças desde o início dos cultivos agrícolas.",
  "Ao identificar e comunicar anomalias, ajuda a interromper rapidamente focos antes que atinjam outras propriedades.",
  "Ao não transportar plantas, frutos ou terra sem autorização, você fecha uma importante porta para as pragas agrícolas.",
];

function GuardianCards({ data }: { data: PageOrgaosData }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Box>
      <Text
        mb={4}
        px={3}
        py={2}
        borderRadius="full"
        bg="green.50"
        color="green.800"
        fontSize={{ base: "xs", sm: "0.78rem" }}
        fontWeight="800"
        textAlign="center"
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap={1.5}
      >
        <Search
          size={14}
          className="shrink-0"
          aria-hidden="true"
        />
        <Box as="span">
          Clique em cada guardião para entender como funciona a fiscalização
          fitossanitária!
        </Box>
      </Text>

      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        gap={4}
        alignItems="start"
      >
        {data.items.map((guardian, index) => {
          const isExpanded = expandedIndex === index;
          const isConsumer = index === data.items.length - 1;

          return (
            <Box
              key={guardian.name}
              onClick={() => setExpandedIndex(isExpanded ? null : index)}
              role="button"
              tabIndex={0}
              aria-expanded={isExpanded}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setExpandedIndex(isExpanded ? null : index);
                }
              }}
              w="100%"
              textAlign="left"
              cursor="pointer"
              overflow="hidden"
              borderRadius={{ base: "md", sm: "18px" }}
              border="1px solid"
              borderColor={
                isExpanded
                  ? "green.500"
                  : isConsumer
                    ? "yellow.300"
                    : "green.200"
              }
              bg={isConsumer ? "yellow.50" : "white"}
              boxShadow={isExpanded ? "0 8px 24px rgba(46,125,50,0.16)" : "sm"}
              _hover={{ transform: "translateY(-3px)", shadow: "md" }}
              transition="all 0.25s ease"
            >
              <Box
                h="130px"
                w="100%"
                position="relative"
                overflow="hidden"
                borderTopRadius="lg"
                bg={isConsumer ? "yellow.100" : "green.50"}
              >
                {!isConsumer ? (
                  <StationPhoto
                    src={guardian.imageSrc}
                    alt={guardian.name}
                    isStudent={false}
                  />
                ) : (
                  <Box
                    position="absolute"
                    inset="0"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    bg="rgba(255,193,7,0.28)"
                  >
                    <Avatar
                      src="/assets/dona_fito_meio_corpo.webp"
                      alt="Dona Fito"
                    />
                  </Box>
                )}
                <Box
                  position="absolute"
                  left={3}
                  bottom={3}
                  px={2}
                  py={isConsumer ? 0.5 : 1}
                  borderRadius="full"
                  bg={isConsumer ? "yellow.500" : "green.700"}
                  color={isConsumer ? "yellow.950" : "white"}
                  fontSize="0.62rem"
                  fontWeight="900"
                >
                  {isConsumer ? (
                    <Box
                      as="span"
                      display="inline-flex"
                      alignItems="center"
                      gap={1}
                    >
                      <Sprout
                        size={12}
                        strokeWidth={1.75}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      Faça sua parte
                    </Box>
                  ) : (
                    `GUARDIÃO ${index + 1}`
                  )}
                </Box>
              </Box>

              {guardian.credit && (
                <Text
                  mt={1}
                  px={{ base: 3.5, sm: 4 }}
                  fontSize="xs"
                  color={{ base: "gray.700", sm: "gray.400" }}
                  fontStyle="italic"
                  display="block"
                  css={{
                    "@media (max-width: 639px)": {
                      fontStyle: "normal",
                      textAlign: "left",
                    },
                  }}
                >
                  {guardian.credit}
                </Text>
              )}

              <Box p={{ base: 3.5, sm: 5 }}>
                <Flex align="center" justify="space-between" gap={3}>
                  <Text
                    minW={{ base: 0, sm: "auto" }}
                    fontWeight="800"
                    fontSize={{ base: "sm", sm: "0.95rem" }}
                    color={isConsumer ? "yellow.900" : "green.900"}
                  >
                    {guardian.name}
                  </Text>
                  <Text
                    fontSize="1.1rem"
                    color="green.700"
                    flexShrink={{ base: 0, sm: 1 }}
                    aria-hidden="true"
                  >
                    {isExpanded ? "−" : "+"}
                  </Text>
                </Flex>
                <Text
                  mt={2}
                  fontSize={{ base: "sm", sm: "0.78rem" }}
                  color="gray.600"
                  lineHeight={{ base: "1.6", sm: "1.55" }}
                >
                  {guardian.desc}
                </Text>
                <Text
                  mt={3}
                  fontSize="xs"
                  fontWeight="800"
                  color="green.700"
                  display="inline-flex"
                  alignItems={{ base: "flex-start", sm: "center" }}
                  gap={1.5}
                  whiteSpace={{ base: "normal", sm: "nowrap" }}
                  lineHeight={{ base: "1.3", sm: "normal" }}
                  minW={{ base: 0, sm: "auto" }}
                >
                  {isExpanded ? (
                    <ChevronUp
                      size={13}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Search
                      size={13}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {isExpanded
                    ? "Clique para recolher"
                    : isConsumer
                      ? "Clique para ver como ajudar"
                      : "Clique para explorar o guardião"}
                </Text>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Box
                        mt={4}
                        pt={4}
                        borderTop="1px solid"
                        borderColor="green.100"
                      >
                        <Text
                          fontSize="0.7rem"
                          fontWeight="900"
                          color="green.800"
                          textTransform="uppercase"
                          display="inline-flex"
                          alignItems="center"
                          gap={1.5}
                          whiteSpace={{ base: "normal", sm: "nowrap" }}
                          lineHeight={{ base: "1.3", sm: "normal" }}
                        >
                          <ClipboardCheck
                            size={13}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          {isConsumer ? "Como ajudar" : "Atuação"}
                        </Text>
                        <Text
                          mt={1}
                          fontSize={{ base: "sm", sm: "0.78rem" }}
                          color="gray.700"
                          lineHeight={{ base: "1.6", sm: "1.55" }}
                        >
                          {guardian.details}
                        </Text>
                        <Text
                          mt={3}
                          fontSize="0.7rem"
                          fontWeight="900"
                          color="orange.800"
                          textTransform="uppercase"
                          display="inline-flex"
                          alignItems="center"
                          gap={1.5}
                          whiteSpace={{ base: "normal", sm: "nowrap" }}
                          lineHeight={{ base: "1.3", sm: "normal" }}
                        >
                          <Target
                            size={13}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          {isConsumer ? "Seu impacto" : "Impacto"}
                        </Text>
                        <Text
                          mt={1}
                          fontSize={{ base: "sm", sm: "0.78rem" }}
                          color="gray.700"
                          lineHeight={{ base: "1.6", sm: "1.55" }}
                        >
                          {guardian.impact ?? GUARDIAN_IMPACTS[index]}
                        </Text>
                        {guardian.links && guardian.links.length > 0 && (
                          <Flex
                            wrap="wrap"
                            gap={2}
                            mt={4}
                            justify="flex-start"
                            w="full"
                            ml={0}
                          >
                            {guardian.links.map((link) => (
                              <Link
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => event.stopPropagation()}
                                display="inline-flex"
                                alignItems="center"
                                gap={1.5}
                                px={3}
                                py={1.5}
                                borderRadius="lg"
                                bg="green.50"
                                color="green.700"
                                border="1px solid"
                                borderColor="green.200"
                                fontSize="xs"
                                fontWeight="semibold"
                                _hover={{ bg: "green.100", borderColor: "green.300" }}
                              >
                                <ExternalLink size={13} aria-hidden="true" />
                                {link.label}
                              </Link>
                            ))}
                          </Flex>
                        )}
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}

export function PageOrgaos({ data }: { data: PageOrgaosData }) {
  if (data.id === "p13") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>
        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>
        <LeadText>{data.leadText}</LeadText>
        <ResearchStations data={data} />
      </Box>
    );
  }

  if (data.id === "p14") {
    return (
      <Box>
        <SectionBadge>{data.badgeLabel}</SectionBadge>
        <PageTitle>
          {data.title}
          {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
          {data.titleSuffix}
        </PageTitle>
        <LeadText>{data.leadText}</LeadText>
        <GuardianCards data={data} />
      </Box>
    );
  }

  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>
        {data.title}
        {data.titleHighlight && <Highlight>{data.titleHighlight}</Highlight>}
        {data.titleSuffix}
      </PageTitle>
      <LeadText>{data.leadText}</LeadText>

      <VStack gap={3} align="stretch">
        {data.items.map((o) => (
          <HStack
            key={o.name}
            bg="white"
            border="1px solid rgba(46,125,50,0.14)"
            borderRadius="16px"
            p={{ base: "14px 16px", sm: "16px 20px" }}
            gap={{ base: 3, sm: 4 }}
            align="flex-start"
            _hover={{
              borderColor: "#66BB6A",
              boxShadow: "0 4px 24px rgba(46,125,50,0.12)",
            }}
            transition="all 0.25s ease"
          >
            <Box
              w="44px"
              h="44px"
              borderRadius="12px"
              bg="linear-gradient(135deg, #2E7D32, #66BB6A)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexShrink={0}
              p="8px"
            >
              <Image
                src={o.imageSrc}
                alt={o.name}
                width={28}
                height={28}
                style={{
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </Box>
            <Box>
              <Text fontWeight="700" fontSize="0.9rem" color="#1B5E20" mb={1}>
                {o.name}
              </Text>
              <Text fontSize="0.78rem" color="gray.600" lineHeight="1.5">
                {o.desc}
              </Text>
            </Box>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────────────
   AMAPA CASES — Dossie Investigativo 3D
───────────────────────────────────────────────────────────────────────────────────── */

export function PageAmapaCases({ data }: { data: PageAmapaCasesData }) {
  return (
    <Box>
      <AmapaCasesSection />
      {/* Fala da Dona Fito */}
      <Box mt={{ base: 3, sm: 6 }}>
        <MascotSpeech
          speech={data.personaText}
          avatarSrc={data.personaImageSrc}
          integratedOnMobile
        />
      </Box>
    </Box>
  );
}

export function PageChain({ data }: { data: PageChainData }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>

      <Box
        bg="linear-gradient(135deg, #1B5E20, #2E7D32)"
        borderRadius={{ base: "20px", sm: "24px" }}
        p={{ base: "28px 20px", sm: "40px 32px" }}
        textAlign="center"
        color="white"
        mb={6}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          w="300px"
          h="300px"
          borderRadius="50%"
          bg="rgba(255,255,255,0.04)"
          top="-80px"
          right="-80px"
          aria-hidden="true"
        />
        <Text
          as="h1"
          fontSize="clamp(1.4rem, 3.5vw, 2rem)"
          fontWeight="900"
          lineHeight="1.2"
          mb={2}
        >
          {data.heroTitle}
          {data.heroHighlight && (
            <>
              {" "}
              <Text as="span" color="#FBC02D">
                {data.heroHighlight}
              </Text>{" "}
              na mesa
            </>
          )}
        </Text>
        <Text
          fontSize="0.9rem"
          opacity={0.85}
          lineHeight="1.65"
          maxW="440px"
          mx="auto"
          mt={3}
        >
          {data.heroSubtitle}
        </Text>
      </Box>

      <SectionHeading>{data.sectionHeading}</SectionHeading>
      <LeadText>{data.leadText}</LeadText>

      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 3 }}
        gap={4}
        my={6}
        alignItems="start"
      >
        {data.chainItems.map((item, idx) => (
          <Box
            key={idx}
            h="auto"
            bg="white"
            borderWidth="1px"
            borderColor="gray.100"
            borderRadius="lg"
            overflow="hidden"
            boxShadow="sm"
            transition="transform 0.2s, box-shadow 0.2s"
            _hover={{ transform: "translateY(-3px)", boxShadow: "md" }}
          >
            <Box
              position="relative"
              h="100px"
              borderTopRadius="md"
              overflow="hidden"
            >
              <Image
                src={item.imageSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
              />
              <Box
                position="absolute"
                top={2}
                left={2}
                px={2}
                py={1}
                borderRadius="full"
                bg="brand.500"
                color="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontSize="xs"
                fontWeight="bold"
              >
                {String(idx + 1).padStart(2, "0")}
              </Box>
            </Box>
            <Text
              mt={1}
              px={4}
              fontSize="xs"
              color="gray.400"
              fontStyle="italic"
              display="block"
              css={{
                "@media (max-width: 639px)": {
                  fontStyle: "normal",
                  textAlign: "left",
                },
              }}
            >
              {item.credit}
            </Text>
            <Box p={4}>
              <Text
                fontSize="0.9rem"
                color="#212121"
                lineHeight="1.55"
                fontWeight="700"
              >
                {item.text}
              </Text>
              <Box
                as="button"
                onClick={() =>
                  setRevealed((current) => ({
                    ...current,
                    [idx]: !current[idx],
                  }))
                }
                aria-expanded={Boolean(revealed[idx])}
                mt={3}
                border="0"
                bg="transparent"
                color="brand.500"
                fontSize="0.76rem"
                fontWeight="800"
                cursor="pointer"
                p={0}
                _hover={{ textDecoration: "underline", color: "brand.600" }}
                _focusVisible={{
                  outline: "2px solid",
                  outlineColor: "brand.500",
                  outlineOffset: "2px",
                }}
              >
                {revealed[idx] ? "Ocultar impacto" : "Descobrir impacto ➔"}
              </Box>
              {revealed[idx] && (
                <Text
                  mt={3}
                  pt={3}
                  borderTop="1px solid"
                  borderColor="gray.100"
                  fontSize="0.8rem"
                  color="gray.600"
                  lineHeight="1.6"
                >
                  {item.studentImpact}
                </Text>
              )}
            </Box>
          </Box>
        ))}
      </SimpleGrid>

      {data.callouts && (
        <VStack gap={4} align="stretch">
          {data.callouts.map((callout, index) => (
            <Callout
              key={index}
              variant="green"
              title={callout.title}
              titleColor="#1B5E20"
              titleFontWeight="extrabold"
            >
              {callout.text}
            </Callout>
          ))}
        </VStack>
      )}
    </Box>
  );
}

export function PageQuiz({
  data,
  onComplete,
  onReset,
  quizState,
  onStateChange,
}: {
  data: PageQuizData
  onComplete?: () => void
  onReset?: () => void
  quizState: CartilhaQuizState
  onStateChange: (state: CartilhaQuizState) => void
}) {
  return (
    <Box>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <Quiz
        onComplete={onComplete}
        onReset={onReset}
        initialState={quizState}
        onStateChange={onStateChange}
      />
    </Box>
  );
}

export function PageFindTheHero({ data }: { data: PageFindTheHeroData }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const discoveredCount = Object.values(revealed).filter(Boolean).length;
  const allDiscovered = discoveredCount === data.characters.length;

  return (
    <Box>
      <style>{`
        @keyframes hoverGentle {
          0%, 100% { transform: rotate(-1deg) scale(1); }
          50% { transform: rotate(1deg) scale(1.02); }
        }
      `}</style>
      <SectionBadge>{data.badgeLabel}</SectionBadge>
      <PageTitle>{data.title}</PageTitle>
      <LeadText>{data.subtitle}</LeadText>

      <Box
        display="inline-flex"
        px={3}
        py={2}
        borderRadius="full"
        bg="gray.100"
        color="gray.700"
        fontSize="0.75rem"
        fontWeight="800"
        mb={4}
      >
        Cartões descobertos: {discoveredCount} / {data.characters.length}
      </Box>

      <SimpleGrid
        columns={{ base: 2, md: 3 }}
        gap={{ base: 4, md: 5 }}
        my={{ base: 5, sm: 8 }}
      >
        {data.characters.map((char) => {
          const isRevealed = revealed[char.id];
          const isHero = char.isHero;

          return (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ height: "100%" }}
            >
              <Box
                h={{ base: "360px", sm: "390px" }}
                w="full"
                p={{ base: 3, sm: 4 }}
                display="flex"
                flexDirection="column"
                bg={isRevealed ? (isHero ? "green.50" : "red.50") : undefined}
                bgGradient={
                  !isRevealed ? "linear(to-b, green.50, #EBF5EB)" : undefined
                }
                borderRadius="xl"
                border="2px solid"
                borderColor={
                  isRevealed ? (isHero ? "green.400" : "red.400") : "green.500"
                }
                textAlign="center"
                cursor="pointer"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [char.id]: true }))
                }
                transition="all 0.3s ease"
                boxShadow="sm"
                animation={
                  !isRevealed
                    ? "hoverGentle 2.5s ease-in-out infinite"
                    : undefined
                }
                _hover={{
                  transform: "translateY(-3px)",
                  rotate: "0deg",
                  shadow: "xl",
                  cursor: "pointer",
                  animation: "none",
                }}
                position="relative"
                overflow="hidden"
                css={{
                  "@media (max-width: 639px)": {
                    height: "280px",
                  },
                }}
              >
                {isRevealed ? (
                  <motion.div
                    initial={{ opacity: 0, rotateY: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      minHeight: 0,
                      flex: 1,
                      overflowY: "auto",
                    }}
                  >
                    <Box
                      position="relative"
                      w="full"
                      h={{ base: "150px", sm: "190px" }}
                      mb={3}
                      borderRadius="lg"
                      overflow="hidden"
                      bg="green.100"
                    >
                      <Image
                        src={char.imageSrc}
                        alt={char.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        style={{ objectFit: "cover" }}
                      />
                    </Box>
                    <Text
                      mt={1}
                      fontWeight="800"
                      color="gray.800"
                      fontSize={{ base: "0.8rem", sm: "1rem" }}
                    >
                      {char.name}
                    </Text>
                    <Text
                      mt={2}
                      px={2}
                      py={1}
                      borderRadius="full"
                      bg={isHero ? "green.100" : "red.100"}
                      fontSize="0.62rem"
                      fontWeight="extrabold"
                      color={isHero ? "green.800" : "red.800"}
                      textTransform="uppercase"
                      letterSpacing="0.04em"
                    >
                      {isHero ? " HERÓI DOS CULTIVOS AGRÍCOLAS" : " VILÃO DOS CULTIVOS AGRÍCOLAS"}
                    </Text>
                    <Text
                      mt={3}
                      fontSize={{ base: "0.65rem", sm: "0.82rem" }}
                      color={isHero ? "green.700" : "red.700"}
                      fontWeight="600"
                    >
                      {char.revealText}
                    </Text>
                  </motion.div>
                ) : (
                  <VStack flex={1} justify="space-between" gap={2} py={1}>
                    <Text
                      color="green.800"
                      fontWeight="800"
                      fontSize="lg"
                      letterSpacing="0.08em"
                      css={{
                        "@media (max-width: 639px)": {
                          fontSize: "0.72rem",
                          letterSpacing: "0.04em",
                          textWrap: "balance",
                        },
                      }}
                    >
                      QUEM SOU EU?
                    </Text>
                    <Box
                      w={{ base: "88px", sm: "104px" }}
                      h={{ base: "88px", sm: "104px" }}
                      borderRadius="full"
                      border="4px solid"
                      borderColor="green.500"
                      bg="green.100"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      position="relative"
                      boxShadow="0 4px 12px rgba(46,125,50,0.22)"
                    >
                      <Image
                        src="/assets/dona_fito_meio_corpo.webp"
                        alt="Dona Fito Investigadora"
                        width={70}
                        height={70}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "contain",
                        }}
                      />
                      <Text
                        position="absolute"
                        top="-3px"
                        left="4px"
                        fontSize="sm"
                        aria-hidden="true"
                      >
                        ✦
                      </Text>
                      <Text
                        position="absolute"
                        bottom="0"
                        right="3px"
                        fontSize="sm"
                        aria-hidden="true"
                      >
                        🍃
                      </Text>
                    </Box>
                    <Text
                      color="gray.700"
                      fontWeight="600"
                      fontSize="sm"
                      letterSpacing="0.02em"
                      css={{
                        "@media (max-width: 639px)": {
                          fontSize: "0.65rem",
                          lineHeight: "1.25",
                          textWrap: "balance",
                        },
                      }}
                    >
                      Clique para descobrir!
                    </Text>
                  </VStack>
                )}
              </Box>
            </motion.div>
          );
        })}
      </SimpleGrid>

      {allDiscovered && data.callouts && (
        <Box
          bg="green.50"
          border="2px solid"
          borderColor="green.400"
          borderRadius="18px"
          p={{ base: 4, sm: 5 }}
          animation="floatIcon 3s ease-in-out infinite"
        >
          <CalloutList callouts={data.callouts} startMt={0} />
        </Box>
      )}
    </Box>
  );
}

export function PageClosing({ data }: { data: PageClosingData }) {
  const pillarIcons = [Leaf, Sprout, Users, Telescope] as const;

  return (
    <Box textAlign="center">
      <SectionBadge>Encerramento</SectionBadge>

      <Box
        bg="linear-gradient(160deg, #1B5E20, #2E7D32, #66BB6A)"
        borderRadius={{ base: "20px", sm: "24px" }}
        p={{ base: "32px 20px", sm: "48px 32px" }}
        color="white"
        mb={{ base: 5, sm: 7 }}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          borderRadius="50%"
          bg="rgba(255,255,255,0.04)"
          w="250px"
          h="250px"
          top="-80px"
          right="-60px"
          aria-hidden="true"
        />
        <Box
          position="relative"
          w="110px"
          h="110px"
          mb={4}
          mx="auto"
          style={{ animation: "floatIcon 3s ease-in-out infinite" }}
          css={{
            "@media (max-width: 639px)": {
              width: "100%",
              height: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
            },
          }}
        >
          <Image
            src="/images/dona-fito.webp"
            alt="Dona Fito, Guardiã da Fitossanidade"
            width={96}
            height={96}
            style={{
              objectFit: "contain",
              width: "96px",
              height: "96px",
              display: "block",
              margin: "0 auto",
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <Box
            position="absolute"
            right="-4px"
            bottom="2px"
            display="flex"
            alignItems="center"
            gap={1}
            px={2}
            py={1}
            borderRadius="full"
            bg="yellow.300"
            color="green.900"
            fontSize="0.58rem"
            fontWeight="900"
            boxShadow="0 3px 10px rgba(0,0,0,0.2)"
            whiteSpace="nowrap"
            css={{
              "@media (min-width: 640px)": {
                position: "absolute",
                left: "50%",
                right: "auto",
                bottom: "-10px",
                width: "fit-content",
                maxWidth: "none",
                marginInline: "0",
                transform: "translateX(-50%)",
                justifyContent: "center",
                textAlign: "center",
                whiteSpace: "nowrap",
                paddingInline: "16px",
                paddingBlock: "4px",
              },
              "@media (max-width: 639px)": {
                position: "static",
                width: "fit-content",
                maxWidth: "100%",
                marginInline: "auto",
                justifyContent: "center",
                textAlign: "center",
                whiteSpace: "normal",
                fontSize: "0.68rem",
                paddingInline: "12px",
              },
            }}
          >
            <BadgeCheck size={14} strokeWidth={2.5} />
            Guardião da Fitossanidade
          </Box>
        </Box>
        <Text
          as="h1"
          fontSize="clamp(1.6rem, 4vw, 2.2rem)"
          fontWeight="900"
          lineHeight="1.2"
          mb={3}
          style={{ whiteSpace: "pre-line" }}
        >
          Parabéns, Jovem Cientista! Agora você é um Guardião Oficial da
          Fitossanidade!
        </Text>
        <Text
          fontSize="0.9rem"
          opacity={0.9}
          lineHeight="1.7"
          maxW="440px"
          mx="auto"
        >
          {data.heroSubtitle}
        </Text>
      </Box>

      <SimpleGrid
        columns={{ base: 2, sm: 2, md: 4 }}
        gap={{ base: 3, sm: 4 }}
        mb={{ base: 5, sm: 7 }}
      >
        {data.pillars.map((p, index) => {
          const PillarIcon = pillarIcons[index] ?? Leaf;

          return (
            <Box
              key={p.label}
              bg="green.50"
              border="1.5px solid"
              borderColor="green.200"
              borderRadius="xl"
              p={4}
              textAlign="center"
              _hover={{
                borderColor: "green.400",
                transform: "translateY(-3px)",
                boxShadow: "md",
              }}
              transition="all 0.2s ease"
            >
              <Box
                w="40px"
                h="40px"
                mb={2}
                mx="auto"
                borderRadius="full"
                bg="white"
                color="green.700"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <PillarIcon size={20} strokeWidth={2.2} aria-hidden="true" />
              </Box>
              <Text fontSize="0.78rem" fontWeight="700" color="#1B5E20">
                {p.label}
              </Text>
              <Text fontSize="0.68rem" color="gray.600" mt={1} lineHeight="1.4">
                {p.sub}
              </Text>
            </Box>
          );
        })}
      </SimpleGrid>

      <Box
        bg="#FBC02D"
        borderRadius="18px"
        p="24px 28px"
        display="flex"
        flexDir="column"
        alignItems="center"
        gap={1}
        mb={6}
      >
        <Text fontSize="1rem" fontWeight="800" color="#212121">
          {data.ctaText}
        </Text>
        <Text fontSize="0.82rem" color="gray.700">
          {data.ctaSub}
        </Text>
      </Box>

      <Callout variant={data.callout.variant} title={data.callout.title}>
        {data.callout.text}
      </Callout>

      <Box textAlign="center" mt={8} pb={5}>
        <Box w="80px" h="2px" bg="green.200" mx="auto" borderRadius="full" />
        <Text
          fontSize="0.78rem"
          color="#2E7D32"
          fontWeight="600"
          mt={4}
          letterSpacing="0.05em"
          textAlign="center"
          mx="auto"
          maxW="100%"
          css={{
            "@media (max-width: 639px)": {
              textAlign: "center",
              paddingInline: 0,
            },
          }}
        >
          {data.footerText}
        </Text>
      </Box>
    </Box>
  );
}
