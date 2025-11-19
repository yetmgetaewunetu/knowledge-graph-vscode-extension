import * as vscode from 'vscode';

export class YetmgetaPanelProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'yetmgetaPanelView';

    constructor(private readonly _extensionUri: vscode.Uri) {}

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview();
    }

    private _getHtmlForWebview() {
        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Yetmgeta's Panel</title>
            <style>
                body {
                    padding: 20px;
                    font-family: var(--vscode-font-family);
                    color: var(--vscode-foreground);
                    background-color: var(--vscode-editor-background);
                }
                .panel-item {
                    margin: 15px 0;
                    padding: 10px;
                    background-color: var(--vscode-editor-inactiveSelectionBackground);
                    border-radius: 4px;
                    font-size: 16px;
                    text-align: center;
                }
            </style>
        </head>
        <body>
            <div class="panel-item">yetmgeta's panel</div>
            <div class="panel-item">yetmgeta's panel</div>
            <div class="panel-item">yetmgeta's panel</div>
        </body>
        </html>`;
    }
}
