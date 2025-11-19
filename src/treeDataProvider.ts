import * as vscode from 'vscode';

export class CustomTreeDataProvider implements vscode.TreeDataProvider<TreeItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<TreeItem | undefined | null> = new vscode.EventEmitter<TreeItem | undefined | null>();
    readonly onDidChangeTreeData: vscode.Event<TreeItem | undefined | null> = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire(undefined);
    }

    getTreeItem(element: TreeItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: TreeItem): Thenable<TreeItem[]> {
        if (!element) {
            // Root level items
            return Promise.resolve([
                new TreeItem(
                    'Item 1',
                    vscode.TreeItemCollapsibleState.None,
                    'item'
                ),
                new TreeItem(
                    'Item 2',
                    vscode.TreeItemCollapsibleState.None,
                    'item'
                ),
                new TreeItem(
                    'Open Preview',
                    vscode.TreeItemCollapsibleState.None,
                    'button'
                ),
                new TreeItem(
                    'Item 3',
                    vscode.TreeItemCollapsibleState.None,
                    'item'
                )
            ]);
        }
        return Promise.resolve([]);
    }
}

export class TreeItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState,
        public readonly itemType: 'item' | 'button'
    ) {
        super(label, collapsibleState);

        if (itemType === 'button') {
            this.command = {
                command: 'customSidebar.openPreview',
                title: 'Open Preview',
                arguments: []
            };
            this.iconPath = new vscode.ThemeIcon('window');
            this.tooltip = 'Click to open preview panel';
        } else {
            this.iconPath = new vscode.ThemeIcon('file');
        }
    }

    contextValue = this.itemType;
}
