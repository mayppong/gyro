import esbuild from "esbuild"
import vuePlugin from "esbuild-plugin-vue3"
import tailwindPlugin from "esbuild-plugin-tailwindcss"

const args = process.argv.slice(2)
const watch = args.includes('--watch')
const deploy = args.includes('--deploy')

const loader = {
  // Add loaders for images/fonts/etc, e.g. { '.svg': 'file' }
  ".css": "css",
  ".ttf": "file",
  ".png": "file"
}

const plugins = [
  vuePlugin(),
  tailwindPlugin()
]

let opts = {
  entryPoints: ['js/app.js'],
  bundle: true,
  outdir: '../priv/static/assets',
  alias: {
    vue: 'vue/dist/vue.esm-bundler.js',
  },
  logLevel: 'info',
  loader,
  plugins
}

if (deploy) {
  opts = {
    ...opts,
    minify: true
  }
}

const promise = esbuild.context(opts)

if (watch) {
  opts = {
    ...opts,
    sourcemap: "inline",
  };
  esbuild
    .context(opts)
    .then((ctx) => {
      ctx.watch();
    })
    .catch((_error) => {
      process.exit(1);
    });
} else {
  esbuild.build(opts);
}
