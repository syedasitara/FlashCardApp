import { StyleSheet, Dimensions, Platform } from 'react-native';
import { colors } from '../constants/colors';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundGradient: {
    flex: 1,
  },

  // Header Styles
  header: {
    backgroundColor: colors.primary,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 25,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '500',
  },

  // Progress Bar
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    marginTop: 15,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 3,
  },

  // Content Area
  content: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    backgroundColor: colors.modalBackground,
    marginHorizontal: 20,
    borderRadius: 25,
    paddingVertical: 50,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  emptyIcon: {
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 35,
  },
  addFirstButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  addFirstButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
    letterSpacing: 0.5,
  },

  // Flashcard Styles
  cardContainer: {
    width: Math.min(width - 50, 400),
    height: 350,
    alignSelf: 'center',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 15,
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
    padding: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    backfaceVisibility: 'hidden',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardFront: {
    backgroundColor: colors.primary,
  },
  cardBack: {
    backgroundColor: colors.secondary,
  },
  cardText: {
    fontSize: width < 400 ? 20 : 22,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 25,
    lineHeight: 32,
    letterSpacing: 0.3,
  },
  cardFrontText: {
    color: colors.white,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  cardBackText: {
    color: colors.white,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  tapHint: {
    fontSize: 14,
    marginTop: 25,
    fontStyle: 'italic',
    fontWeight: '500',
  },
  frontTapHint: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  backTapHint: {
    color: 'rgba(255, 255, 255, 0.8)',
  },

  // Controls Section
  controls: {
    marginTop: 30,
    paddingHorizontal: 15,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: width < 400 ? 16 : 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: colors.white,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: colors.lightGray,
    minWidth: width < 400 ? 100 : 'auto',
  },
  navButtonDisabled: {
    backgroundColor: colors.lightGray,
    borderColor: colors.gray,
  },
  navButtonText: {
    fontSize: width < 400 ? 14 : 16,
    fontWeight: '600',
    marginHorizontal: 6,
    letterSpacing: 0.3,
  },
  navButtonTextActive: {
    color: colors.primary,
  },
  navButtonTextDisabled: {
    color: colors.gray,
  },
  showAnswerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: width < 400 ? 20 : 24,
    paddingVertical: 14,
    borderRadius: 30,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    minWidth: width < 400 ? 160 : 'auto',
  },
  showAnswerButtonText: {
    color: colors.textPrimary,
    fontSize: width < 400 ? 14 : 16,
    fontWeight: '700',
    marginLeft: 8,
    letterSpacing: 0.3,
  },

  // FAB Buttons
  fabContainer: {
    position: 'absolute',
    bottom: 35,
    right: 25,
    alignItems: 'center',
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  fabAdd: {
    backgroundColor: colors.primary,
  },
  fabEdit: {
    backgroundColor: colors.success,
  },
  fabDelete: {
    backgroundColor: colors.danger,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 30,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 25,
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderRadius: 20,
    padding: 18,
    fontSize: 16,
    backgroundColor: colors.light,
    marginBottom: 20,
    textAlignVertical: 'top',
    minHeight: 90,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  answerInput: {
    minHeight: 110,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  cancelButton: {
    backgroundColor: colors.light,
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  saveButton: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  cancelButtonText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Responsive Layout Helpers
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});