import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export const colors = {
  iceBlue: '#d6f3fb',
  black: '#000',
  navGray: '#000',
  white: '#fff',
  sunsetOrange: '#ff9450',
};

export const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    backgroundColor: colors.iceBlue,
  },
  safeArea: {
    flex: 1,
    paddingTop: 38,
    paddingHorizontal: 8,
  },
  topBar: {
    position: 'absolute',
    left: 10,
    top: 20,
    zIndex: 2,
  },
  recoTripName: {
    fontFamily: 'Brush Script MT',
    fontSize: 18,
    color: colors.black,
  },
  helloText: {
    color: colors.black,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 60,
    marginLeft: 16,
    marginBottom: 12,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 24,
    paddingTop: 8,
  },
  selectTripButton: {
    backgroundColor: colors.black,
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 18,
    width: 280,
    marginBottom: 10,
  },
  selectTripButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
  },
  selectTripButtonDescription: {
    color: colors.white,
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.85,
    marginTop: 6,
  },
  bookingsButton: {
    backgroundColor: colors.black,
    paddingVertical: 30,
    paddingHorizontal: 40,
    borderRadius: 18,
    width: 280,
    marginBottom: 24,
  },
  bookingsButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 22,
    textAlign: 'center',
  },
  descriptionWrap: {
    paddingHorizontal: 20,
  },
  lovelyDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: colors.black,
    textAlign: 'center',
    lineHeight: 18,
  },
  navBar: {
    position: 'center',
    bottom: 5,
    width: 380,
    backgroundColor: colors.black,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 5,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    shadowColor: '#333',
    shadowOpacity: 0.7,
    shadowRadius: 10,
  },
  navItem: {
    alignItems: 'center',
  },
  navIconWrap: {
    backgroundColor: '#131313ff',
    borderRadius: 5000,
    padding: 5,
    marginBottom: 2,
  },
  activeNavIcon: {
    backgroundColor: colors.sunsetOrange,
  },
  navIcon: {
    fontSize: 25,
    color: colors.white,
  },
  navText: {
    fontSize: 8,
    color: '#aaa',
  },
  activeNavText: {
    color: colors.white,
  },
});
