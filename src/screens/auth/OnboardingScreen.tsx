import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { colors, spacing, borderRadius, fontSize } from '../../styles/colors';
import { storage } from '../../utils/storage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type OnboardingScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;
};

interface Slide {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  colors: string[];
}

const slides: Slide[] = [
  {
    id: '1',
    icon: 'shield-checkmark',
    title: 'Bem-vinda ao SafeHer',
    description: 'Sua segurança e proteção em um único aplicativo. Estamos aqui para você.',
    colors: [colors.pink[500], colors.purple[500]],
  },
  {
    id: '2',
    icon: 'call',
    title: 'Botão de Emergência SOS',
    description: 'Alerta instantâneo para seus contatos de confiança em situações de perigo.',
    colors: [colors.rose[500], colors.pink[500]],
  },
  {
    id: '3',
    icon: 'navigate',
    title: 'Rastreamento de Trajeto',
    description: 'Compartilhe sua rota e receba alertas se desviar do caminho ou parar inesperadamente.',
    colors: [colors.purple[500], colors.pink[500]],
  },
  {
    id: '4',
    icon: 'map',
    title: 'Mapa de Segurança',
    description: 'Identifique áreas seguras e perigosas com base em relatos da comunidade.',
    colors: [colors.pink[500], colors.rose[500]],
  },
  {
    id: '5',
    icon: 'calendar',
    title: 'Modo Encontro',
    description: 'Configure encontros com segurança, alertas automáticos e botão de fuga para emergências.',
    colors: [colors.purple[600], colors.purple[400]],
  },
];

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleFinish();
    }
  };

  const handleSkip = () => {
    handleFinish();
  };

  const handleFinish = async () => {
    await storage.setOnboardingSeen(true);
    navigation.replace('Register');
  };

  const renderSlide = ({ item }: { item: Slide }) => (
    <View style={styles.slide}>
      <LinearGradient
        colors={item.colors}
        style={styles.iconContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Ionicons name={item.icon} size={80} color={colors.white} />
      </LinearGradient>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>

      {/* Decorative Hearts */}
      <View style={styles.heartsContainer}>
        <Ionicons name="heart" size={20} color={colors.pink[400]} />
        <Ionicons name="heart" size={16} color={colors.pink[300]} />
        <Ionicons name="heart" size={20} color={colors.pink[400]} />
      </View>
    </View>
  );

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {slides.map((_, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => flatListRef.current?.scrollToIndex({ index })}
        >
          <View
            style={[
              styles.dot,
              index === currentIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <LinearGradient
      colors={[colors.pink[50], colors.purple[50], colors.rose[50]]}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="shield-checkmark" size={24} color={colors.pink[600]} />
          <Text style={styles.logoText}>SafeHer</Text>
        </View>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipText}>Pular</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        bounces={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        {renderDots()}

        <TouchableOpacity onPress={handleNext}>
          <LinearGradient
            colors={[colors.pink[500], colors.purple[500]]}
            style={styles.button}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>
              {currentIndex === slides.length - 1 ? 'Começar' : 'Próximo'}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.white} />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>
            Já tem uma conta? <Text style={styles.loginLink}>Faça login</Text>
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Message */}
      <LinearGradient
        colors={[colors.pink[500], colors.purple[500]]}
        style={styles.bottomBar}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.bottomText}>
          Você não está sozinha. Estamos juntas nessa luta. 💪
        </Text>
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl + 10,
    paddingBottom: spacing.md,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoText: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.pink[600],
  },
  skipText: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: '700',
    color: colors.pink[600],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    fontSize: fontSize.lg,
    color: colors.gray[700],
    textAlign: 'center',
    lineHeight: 28,
  },
  heartsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 32,
    backgroundColor: colors.pink[500],
  },
  dotInactive: {
    width: 8,
    backgroundColor: colors.pink[200],
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    shadowColor: colors.pink[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: spacing.lg,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.white,
  },
  loginText: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    textAlign: 'center',
  },
  loginLink: {
    color: colors.pink[600],
    fontWeight: '600',
  },
  bottomBar: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  bottomText: {
    fontSize: fontSize.sm,
    color: colors.pink[100],
    textAlign: 'center',
  },
});
