import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from './colors';

export const commonStyles = StyleSheet.create({
  // Containers
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  
  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPink: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.pink[200],
    shadowColor: colors.pink[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  
  // Buttons
  button: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: colors.pink[500],
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  buttonTextPrimary: {
    color: colors.white,
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  
  // Inputs
  input: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.pink[200],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.base,
    color: colors.gray[900],
  },
  inputFocused: {
    borderColor: colors.pink[500],
  },
  inputError: {
    borderColor: colors.red[500],
  },
  
  // Text
  heading1: {
    fontSize: fontSize['3xl'],
    fontWeight: '700',
    color: colors.pink[600],
    marginBottom: spacing.sm,
  },
  heading2: {
    fontSize: fontSize['2xl'],
    fontWeight: '600',
    color: colors.pink[600],
    marginBottom: spacing.sm,
  },
  heading3: {
    fontSize: fontSize.xl,
    fontWeight: '600',
    color: colors.pink[600],
    marginBottom: spacing.sm,
  },
  bodyText: {
    fontSize: fontSize.base,
    color: colors.gray[700],
    lineHeight: 24,
  },
  smallText: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
  },
  errorText: {
    fontSize: fontSize.sm,
    color: colors.red[500],
    marginTop: spacing.xs,
  },
  
  // Layouts
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  
  // Spacing
  mb1: { marginBottom: spacing.xs },
  mb2: { marginBottom: spacing.sm },
  mb3: { marginBottom: spacing.md },
  mb4: { marginBottom: spacing.lg },
  mb6: { marginBottom: spacing.xl },
  
  mt1: { marginTop: spacing.xs },
  mt2: { marginTop: spacing.sm },
  mt3: { marginTop: spacing.md },
  mt4: { marginTop: spacing.lg },
  mt6: { marginTop: spacing.xl },
  
  p2: { padding: spacing.sm },
  p3: { padding: spacing.md },
  p4: { padding: spacing.lg },
  p6: { padding: spacing.xl },
  
  // Shadows
  shadow: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLg: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
});
