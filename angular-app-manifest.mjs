
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {
  "src/app/features/features.route.ts": [
    {
      "path": "chunk-HXAOYEGB.js",
      "dynamicImport": false
    }
  ]
},
  assets: {
    'index.csr.html': {size: 711, hash: '417882f4c3d97995462a1e48ca938dfffe62c3b1428a92f4c25b17373b306277', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1251, hash: '9a92cfd12f07f7e2d1f39acd5cb9e5c9d7c1a1b0ba8a2fd05135e156576945f6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)}
  },
};
