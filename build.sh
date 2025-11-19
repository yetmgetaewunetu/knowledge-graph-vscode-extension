#!/bin/bash

# Build script for VS Code Extension with React Integration
# This script builds the React app and copies it to the extension

echo "🔨 Building React app from ../kd..."
cd ../kd
npm run build

if [ $? -ne 0 ]; then
    echo "❌ React build failed!"
    exit 1
fi

echo "✅ React build successful!"

echo "📁 Copying files to extension media folder..."
cd ../extension
mkdir -p media
cp -r ../kd/dist/* media/
cp ../kd/public/assets/code-graph.json media/assets/

echo "🔨 Compiling TypeScript extension..."
npx tsc -p .

if [ $? -ne 0 ]; then
    echo "❌ Extension compilation failed!"
    exit 1
fi

echo "✅ Extension build complete!"
echo ""
echo "🚀 Press F5 in VS Code to run the extension"
echo "   Click 'Open Preview' in the sidebar to see the Knowledge Graph!"
