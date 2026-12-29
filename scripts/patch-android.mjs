// Applies our native changes to the generated android/ folder (run after `npx cap add android`).
// - app locked to portrait  - full-screen video opens in landscape (native/android-src/MainActivity.java)
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const manifest = 'android/app/src/main/AndroidManifest.xml';
const activity = 'android/app/src/main/java/com/mrhabzbz/skillforge/MainActivity.java';
if (!existsSync(manifest) || !existsSync(activity)) throw new Error('android/ not found or package changed; run `npx cap add android` first');

let xml = readFileSync(manifest, 'utf8');
if (!/configChanges="[^"]*orientation[^"]*"/.test(xml) || !/configChanges="[^"]*screenSize[^"]*"/.test(xml)) {
  throw new Error('configChanges must include orientation and screenSize, or rotating would restart the app');
}
if (!xml.includes('android:screenOrientation=')) {
  xml = xml.replace(/<activity\b/, '<activity\n            android:screenOrientation="portrait"');
  writeFileSync(manifest, xml);
}
if (!xml.includes('android:screenOrientation="portrait"')) throw new Error('could not lock orientation');
copyFileSync('native/android-src/MainActivity.java', activity);
copyFileSync('native/android-src/ProgressFilePlugin.java', activity.replace('MainActivity', 'ProgressFilePlugin'));
console.log('Android patched: portrait lock + landscape full-screen video');
