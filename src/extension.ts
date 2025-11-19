import * as vscode from 'vscode';
import { CustomTreeDataProvider } from './treeDataProvider';
import { CustomTerminal } from './customTerminal';
import { YetmgetaPanelProvider } from './panelProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Custom Sidebar Extension is now active!');

    // Register the tree data provider for the sidebar
    const treeDataProvider = new CustomTreeDataProvider();
    const treeView = vscode.window.createTreeView('customTreeView', {
        treeDataProvider: treeDataProvider
    });

    context.subscriptions.push(treeView);

    // Register the custom panel view
    const panelProvider = new YetmgetaPanelProvider(context.extensionUri);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(YetmgetaPanelProvider.viewType, panelProvider)
    );

    // Register command to open preview
    const openPreviewCommand = vscode.commands.registerCommand('customSidebar.openPreview', () => {
        const panel = vscode.window.createWebviewPanel(
            'customPreview',
            'Knowledge Graph',
            vscode.ViewColumn.Beside,
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [
                    vscode.Uri.joinPath(context.extensionUri, 'media')
                ]
            }
        );

        panel.webview.html = getWebviewContent(panel.webview, context.extensionUri);
    });

    context.subscriptions.push(openPreviewCommand);

    // Register command to show custom terminal tab
    const customTerminal = new CustomTerminal(context);
    const showTerminalCommand = vscode.commands.registerCommand('customSidebar.showTerminalTab', () => {
        customTerminal.show();
    });

    context.subscriptions.push(showTerminalCommand);
}

function getWebviewContent(webview: vscode.Webview, extensionUri: vscode.Uri): string {
    // Get URIs for the built React app assets
    const scriptUri = webview.asWebviewUri(
        vscode.Uri.joinPath(extensionUri, 'media', 'assets', 'index-DjMxhcVr.js')
    );
    const styleUri = webview.asWebviewUri(
        vscode.Uri.joinPath(extensionUri, 'media', 'assets', 'index-Bt7K7CGV.css')
    );
    const codeGraphUri = webview.asWebviewUri(
        vscode.Uri.joinPath(extensionUri, 'media', 'assets', 'code-graph.json')
    );

    // Use a nonce for security
    const nonce = getNonce();

    return `<!doctype html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; connect-src ${webview.cspSource}; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}'; img-src ${webview.cspSource} https: data:; font-src ${webview.cspSource};">
        <title>Knowledge Graph</title>
        <link rel="stylesheet" crossorigin href="${styleUri}">
        <style>
            body, html {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                overflow: hidden;
            }
            #root {
                width: 100%;
                height: 100%;
            }
        </style>
    </head>
    <body>
        <div id="root"></div>
        <script nonce="${nonce}">
            // Make the code-graph.json URL available to the React app
            window.__CODE_GRAPH_URL__ = '${codeGraphUri}';
            console.log('Code Graph URL:', window.__CODE_GRAPH_URL__);
        </script>
        <script type="module" nonce="${nonce}" crossorigin src="${scriptUri}"></script>
    </body>
    </html>`;
}

function getNonce(): string {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}

export function deactivate() {}
