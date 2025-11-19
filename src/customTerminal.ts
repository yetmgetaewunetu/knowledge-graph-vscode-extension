import * as vscode from 'vscode';

export class CustomTerminal {
    private terminal: vscode.Terminal | undefined;

    constructor(context: vscode.ExtensionContext) {

        // Clean up terminal when it's closed
        context.subscriptions.push(
            vscode.window.onDidCloseTerminal((closedTerminal) => {
                if (this.terminal === closedTerminal) {
                    this.terminal = undefined;
                }
            })
        );
    }

    show(): void {
        if (!this.terminal) {
            this.terminal = vscode.window.createTerminal({
                name: 'Custom Terminal Tab',
                iconPath: new vscode.ThemeIcon('terminal'),
                message: 'Welcome to the custom terminal tab!\n'
            });
        }
        this.terminal.show();
    }

    dispose(): void {
        if (this.terminal) {
            this.terminal.dispose();
            this.terminal = undefined;
        }
    }
}
