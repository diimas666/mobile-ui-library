import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { gap: 8 },
  item: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray200,
    overflow: 'hidden',
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  question: { flex: 1, fontSize: 16, fontWeight: '500', color: colors.gray800, marginRight: 12 },
  icon: { fontSize: 20, color: colors.primary, fontWeight: '600' },
  answerWrapper: { overflow: 'hidden' },
  answer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    fontSize: 14,
    color: colors.gray600,
    lineHeight: 22,
  },
});
