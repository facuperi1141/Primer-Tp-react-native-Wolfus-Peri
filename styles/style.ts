import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },

  header: {
    width: '100%',
    height: 90,
    backgroundColor: '#eeff00',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 15,
  },

  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  logo: {
    width: 230,
    height: 120,
    marginTop: 35,
    marginBottom: 30,
    resizeMode: 'contain',
  },

  input: {
    width: '85%',
    height: 45,
    borderWidth: 1,
    borderColor: '#0026ff',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  button: {
    width: '85%',
    backgroundColor: '#0010ee',
    padding: 14,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },

  link: {
    marginTop: 18,
    fontSize: 15,
    fontWeight: '500',
  },

  message: {
    marginTop: 25,
    fontSize: 16,
    fontWeight: 'bold',
  },

});