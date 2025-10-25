import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';

export default function WalletScreen() {
  const [connectedWallet, setConnectedWallet] = useState(null);

  const openWallet = async (wallet) => {
    let deepLink = '';
    switch (wallet) {
      case 'trust':
        deepLink = 'trust://';
        break;
      case 'chainpocket':
        deepLink = 'chainpocket://';
        break;
      case 'metamask':
        deepLink = 'metamask://';
        break;
      default:
        return;
    }

    try {
      const supported = await Linking.canOpenURL(deepLink);
      if (supported) {
        await Linking.openURL(deepLink);
        setConnectedWallet(wallet);
        Alert.alert(wallet.charAt(0).toUpperCase() + wallet.slice(1), 'Opening wallet app...');
      } else {
        Alert.alert(
          `${wallet.charAt(0).toUpperCase() + wallet.slice(1)} not installed`,
          `Please install ${wallet.charAt(0).toUpperCase() + wallet.slice(1)} to continue.`
        );
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect Your Wallet</Text>

      {connectedWallet ? (
        <Text style={styles.connectedText}>
          Connected Wallet: {connectedWallet.charAt(0).toUpperCase() + connectedWallet.slice(1)}
        </Text>
      ) : (
        <>
          <TouchableOpacity style={styles.button} onPress={() => openWallet('trust')}>
            <Text style={styles.buttonText}>Connect Trust Wallet</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => openWallet('chainpocket')}>
            <Text style={styles.buttonText}>Connect ChainPocket</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => openWallet('metamask')}>
            <Text style={styles.buttonText}>Connect MetaMask</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212', padding: 20,
  },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  button: { backgroundColor: '#3B82F6', padding: 15, borderRadius: 10, marginVertical: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  connectedText: { color: '#0f0', fontSize: 18, marginTop: 20, fontWeight: 'bold' },
});
