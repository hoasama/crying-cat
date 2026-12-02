const vscode = require('vscode');

exports.activate = (ctx) => {
  const media = vscode.Uri.joinPath(ctx.extensionUri, 'media');
  const assets = vscode.Uri.joinPath(ctx.extensionUri, 'assets');

  ctx.subscriptions.push(
    vscode.window.registerWebviewViewProvider('seasons.view', {
      resolveWebviewView(v) {
        v.webview.options = { enableScripts: true, localResourceRoots: [media, assets] };
        const src = v.webview.asWebviewUri(vscode.Uri.joinPath(media, 'cat.js'));
        v.webview.html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${v.webview.cspSource}; img-src ${v.webview.cspSource}; style-src 'unsafe-inline';">
<style>html,body{margin:0;padding:0}canvas{width:min(100%,192px);display:block;margin:0 auto;image-rendering:pixelated}</style>
</head><body><canvas id="c"></canvas><script src="${src}" data-assets="${v.webview.asWebviewUri(assets)}"></script></body></html>`;
      },
    })
  );
};

exports.deactivate = () => {};
