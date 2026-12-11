import React, { useEffect, useState } from 'react';
import { Button, SafeAreaView, Text, View } from 'react-native';
import { activateEngine, verifyAgainstReference } from './src/verifyApi';

// Employee Attendance Face Check starter for React Native. Uses the FaceOnLive module on the device.
const USE_CASE = 'employee-attendance-face-check';
// Replace with the photo from your capture screen and your stored reference photo.
const PROBE_URI = 'file:///path/to/probe.jpg';
const REFERENCE_URI = 'file:///path/to/reference.jpg';

export default function App() {
  const [status, setStatus] = useState('Starting...');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    activateEngine().then(setStatus).catch((err) => setStatus(String(err)));
  }, []);

  const onPress = async () => {
    setBusy(true);
    setStatus('Checking...');
    try {
      setStatus(await verifyAgainstReference(PROBE_URI, REFERENCE_URI));
    } catch (err) {
      setStatus('Check failed: ' + String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <View style={{ gap: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: '600' }}>Employee Attendance Face Check</Text>
        <Text>{status}</Text>
        <Text>Use case: {USE_CASE}</Text>
        <Button title="Start check" onPress={onPress} disabled={busy} />
      </View>
    </SafeAreaView>
  );
}
