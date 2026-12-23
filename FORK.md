# PolyPod compatibility fork

Based on upstream v4.1.2, commit 94fe2c2. The Android changes support React Native 0.86: nullable original track bundles, void-returning coroutine bridge methods, and HeadlessJsTaskService ReactContext access. TypeScript sources are unchanged.

On iOS, SwiftAudioEx 1.1.0 (MIT, licence in ios/SwiftAudioEx/LICENSE) is part of this package instead of a separate pod, so it can carry one addition: `makePlayerAsset`, which lets the app supply the asset for each item the player loads. PolyPod uses it to read ahead in an episode while it streams. Clearing the player also lets go of its item, so a cleared asset stops loading. The rest of SwiftAudioEx is unchanged; the old copies of RepeatMode and DispatchQueueType in ios/RNTrackPlayer/Vendor are gone, as SwiftAudioEx has both.

PolyPod installs a public GitHub archive pinned to a full commit SHA. The lib directory is intentionally tracked so archive consumers receive the published JavaScript and declarations without installing the upstream development toolchain. These files are copied unchanged from the npm react-native-track-player 4.1.2 distribution; src matches that distribution exactly. For future TypeScript changes, regenerate lib using the upstream v4 development toolchain before committing.

Run npm test for compatibility checks. These source checks supplement native app builds; they do not replace runtime playback testing.

The original Apache-2.0 licence and notices are retained.
