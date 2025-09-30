import { StyleSheet } from 'react-native';

export const colors = {
  background: '#000000',              // Black background
  box: '#32323aff',                    // Dark grey box
  input: '#555564',                  // Lighter grey inputs
  text: '#FFFFFF',                   // White text
  buttonBackground: '#393943',       // Same as box for button base
  buttonGlow: '#4e425fff',             // Purple glowing border color
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  box: {
    width: '90%',
    maxWidth: 370,
    backgroundColor: colors.box,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
    shadowColor: '#2f2b2bff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 18,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: colors.input,
    borderRadius: 24,
    color: colors.text,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 17,
    marginBottom: 18,
  },
  button: {
    width: '100%',
    borderRadius: 24,
    paddingVertical: 16,
    backgroundColor: colors.buttonBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    borderWidth: 2,
    borderColor: colors.buttonGlow,
    shadowColor: colors.buttonGlow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.75,
    shadowRadius: 18,
    elevation: 20,
  },
  buttonText: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '600',
  },
  bottomLink: {
    color: colors.text,
    fontSize: 16,
    marginTop: 30,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
