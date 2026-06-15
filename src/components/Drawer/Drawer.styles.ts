import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    zIndex: 100,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.78,
    backgroundColor: colors.white,
    zIndex: 101,
    paddingTop: 48,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  header: { paddingHorizontal: 20, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: colors.gray200 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: colors.gray900 },
  headerSubtitle: { fontSize: 14, color: colors.gray500, marginTop: 4 },
  menu: { paddingVertical: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  menuItemActive: { backgroundColor: colors.primaryLight },
  menuItemText: { fontSize: 16, color: colors.gray700 },
  menuItemTextActive: { color: colors.primary, fontWeight: '600' },
  footer: { marginTop: 'auto', padding: 20, borderTopWidth: 1, borderTopColor: colors.gray200 },
});
