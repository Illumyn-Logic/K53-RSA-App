import { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ExamMedia } from '@/types/assessments';
import { resolveExamMedia } from '@/data/examMedia';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';

export function ExamIllustrations({ media }: { media: ExamMedia[] }) {
  const [zoom, setZoom] = useState<ExamMedia | null>(null);
  const [scale, setScale] = useState(1);
  return <View>
    {media.map((asset, i) => {
      const source = resolveExamMedia(asset);
      return <View key={JSON.stringify([asset.id, asset.version])} style={styles.asset}>
        {source ? <>
          <Image source={source} accessibilityLabel={asset.alt} resizeMode="contain" style={styles.image} />
          <Button title={`Enlarge illustration ${i + 1}`} variant="outline" onPress={() => { setZoom(asset); setScale(1); }} />
        </> : <Text accessibilityRole="alert">This saved illustration is unavailable.</Text>}
      </View>;
    })}
    <Modal visible={zoom !== null} onRequestClose={() => setZoom(null)}>
      <Screen>
        <Button title="Close illustration" variant="outline" onPress={() => setZoom(null)} />
        <View style={styles.controls}>
          <Button title="Zoom out" disabled={scale <= 1} onPress={() => setScale(s => Math.max(1, s - 0.5))} />
          <Button title="Zoom in" disabled={scale >= 4} onPress={() => setScale(s => Math.min(4, s + 0.5))} />
        </View>
        <ScrollView horizontal><ScrollView>
          {zoom && <Image source={resolveExamMedia(zoom)} accessibilityLabel={zoom.alt} resizeMode="contain"
            style={{ width: 320 * scale, height: 420 * scale }} />}
        </ScrollView></ScrollView>
      </Screen>
    </Modal>
  </View>;
}
const styles = StyleSheet.create({ asset: { gap: 8, marginBottom: 12 }, image: { width: '100%', height: 240 }, controls: { flexDirection: 'row', gap: 12, marginVertical: 12 } });
