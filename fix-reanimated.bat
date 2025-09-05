@echo off
echo Fixing React Native Reanimated version mismatch...
echo.

echo 1. Stopping Metro bundler if running...
taskkill /f /im node.exe 2>nul

echo 2. Cleaning React Native cache...
npx react-native start --reset-cache --port 8081

echo 3. Cache cleaned and Metro restarted!
echo.
echo 4. Now try running your app again:
echo    - For Android: npx react-native run-android
echo    - For iOS: npx react-native run-ios
echo.
echo If you still get version mismatch errors, try:
echo - Clean Android build: cd android && ./gradlew clean && cd ..
echo - Clean iOS build: cd ios && xcodebuild clean && cd ..
echo.
pause









