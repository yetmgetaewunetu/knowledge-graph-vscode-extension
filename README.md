# Custom Sidebar Extension

A VS Code extension that demonstrates custom UI components including a sidebar view, terminal tab, and preview panel **with integrated React-based Knowledge Graph visualization**.

## Features

### 1. Custom Sidebar View
- A new activity bar icon that opens a custom sidebar
- Contains a tree view with dropdown list items
- Includes a special "Open Preview" button item

### 2. Terminal Tab
- Creates a custom terminal tab in the VS Code terminal panel
- Can be opened via command palette

### 3. **Knowledge Graph Preview Panel** ✨
- Opens a split-screen webview panel on the right side
- Displays an **interactive knowledge graph** built with React and ReactFlow
- Visualizes code structure, dependencies, and relationships
- Features:
  - Interactive node expansion/collapse
  - Color-coded node types (modules, functions, classes, variables, etc.)
  - Relationship edges (imports, contains, uses, etc.)
  - MiniMap for navigation
  - Zoom and pan controls

### 4. Custom Panel Tab
- "Yetmgeta's Panel" in the bottom panel area
- Displays custom content alongside Terminal/Output/Debug Console

## Development

### Setup
```bash
npm install
```

### Build React App
The extension integrates a React app from the `../kd` directory. To build and copy the React app:
```bash
npm run build:react
```

### Compile Extension
```bash
npm run compile
```

### Watch mode
```bash
npm run watch
```

### Running the Extension
1. Press `F5` to open a new Extension Development Host window
2. Look for the custom sidebar icon in the activity bar
3. Click "Open Preview" button in the sidebar to open the **Knowledge Graph**
4. Use Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`) and run "Show Custom Terminal Tab"

## Extension Structure

- `src/extension.ts` - Main extension activation and command registration
- `src/treeDataProvider.ts` - Tree view data provider for the sidebar
- `src/customTerminal.ts` - Custom terminal tab implementation
- `src/panelProvider.ts` - Custom panel view provider
- `media/` - Built React app files (auto-generated from `../kd`)
  - `assets/index-*.js` - React app JavaScript bundle
  - `assets/index-*.css` - React app styles
  - `assets/code-graph.json` - Knowledge graph data (19k+ lines)
- `package.json` - Extension manifest with contributions
- `tsconfig.json` - TypeScript configuration

## React App Integration

The extension embeds a React-based knowledge graph visualizer:

### How It Works
1. The React app in `../kd` is built using Vite
2. Built files are copied to `extension/media/`
3. The webview serves the React app with proper CSP headers
4. The `code-graph.json` file is loaded via VS Code's webview URI scheme

### Updating the React App
1. Make changes in `../kd/src/`
2. Run `npm run build:react` from the extension directory
3. Recompile the extension: `npm run compile`
4. Reload the Extension Development Host

## Commands

- `customSidebar.openPreview` - Opens the knowledge graph preview panel
- `customSidebar.showTerminalTab` - Shows the custom terminal tab

## Requirements

- VS Code version 1.80.0 or higher

## License

ISC
