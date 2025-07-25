import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';

const WebViewScreen = () => {
  const navigation = useNavigation();
  const [showClose, setShowClose] = useState(false);

  const injectedJS = `
    window.onscroll = function() {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (scrollY >= height) {
        window.ReactNativeWebView.postMessage("bottom");
      }
    };
    true;
  `;

  const handleMessage = (event) => {
    if (event.nativeEvent.data === 'bottom') {
      setShowClose(true);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://eflow.click/privacy/' }}
        injectedJavaScript={injectedJS}
        onMessage={handleMessage}
      />
      {showClose && (
        <Text onPress={() => navigation.navigate('GameScreen')} style={styles.closeText}>
          Close
        </Text>
      )}
    </View>
  );
};

export default WebViewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeText: {
    textAlign: 'center',
    padding: 12,
    backgroundColor: '#eee',
    fontSize: 16,
  },
});
