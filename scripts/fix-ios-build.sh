#!/bin/bash
# Очистка кэша iOS и переустановка pods (если сборка падает)

set -e
cd "$(dirname "$0")/.."

echo "→ Очистка кэша Xcode..."
rm -rf ios/Pods ios/build
rm -rf ~/Library/Developer/Xcode/DerivedData/MobileUILibraryTemp-*

echo "→ Переустановка CocoaPods..."
cd ios && pod install && cd ..

echo "✓ Готово. Запуск: npm run ios"
