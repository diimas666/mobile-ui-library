import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  slide: {
    width: width - 32,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginHorizontal: 16,
  },
  image: { width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: colors.white, marginTop: 4, opacity: 0.9 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginTop: 12, gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gray300 },
  dotActive: { backgroundColor: colors.primary, width: 20 },
});
