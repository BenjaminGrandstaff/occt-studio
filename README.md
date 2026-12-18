# OCCT Studio

A local browser interface for [opencascade-c-bridge](https://github.com/BenjaminGrandstaff/opencascade-c-bridge). Open a saved parametric CAD model to inspect its geometry, draw and constrain sketches, edit solid features, and check the result before saving. The studio and classic viewer use the engine's local model API.

## Run

Build or install `occt-view` from the bridge with `--assets` support. Follow the bridge's [build instructions](https://github.com/BenjaminGrandstaff/opencascade-c-bridge#build-and-test) for the native library and Rust commands. Use the runtime library path from that build when running the studio.

```sh
git clone https://github.com/BenjaminGrandstaff/occt-studio.git
cd occt-studio
OCCT_VIEW=/path/to/occt-view ./occt-studio /path/to/model.json
```

If `occt-view` is on your PATH, omit `OCCT_VIEW`. The launcher opens the classic viewer and prints its local URL. Select **Sketch studio** or append `studio` to the URL. Pass `--no-open` to print the URL without opening a browser. The engine listens on loopback and serves both the browser assets and the model API.

To try the bracket, extract the saved model from the bridge's build request.

```sh
jq '.model' /path/to/opencascade-c-bridge/tools/model/bracket.request.json > bracket.json
./occt-studio bracket.json
```

See the [Sketch Studio guide](https://github.com/BenjaminGrandstaff/opencascade-c-bridge/blob/main/docs/SKETCH_STUDIO.md) for editing workflows.

## Develop

The browser uses native JavaScript modules and WebGL. Node.js 24 runs the tests.

```sh
node --test --test-concurrency=1 web/*.test.mjs
```

## License

MIT. The browser code was extracted from [opencascade-c-bridge](https://github.com/BenjaminGrandstaff/opencascade-c-bridge/tree/a9708818/rust/occt-parametric/src/bin/view/web). See [LICENSE](LICENSE).
