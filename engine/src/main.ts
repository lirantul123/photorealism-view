import { Engine } from "./core/Engine";
import { TilesetLoader } from "./tiles/TilesetLoader";

const container = document.getElementById("app")!;
const engine = new Engine(container);

const tilesetLoader = new TilesetLoader();

engine.start();

const addTileBtn = document.getElementById("addTile")!;

addTileBtn.addEventListener("click", () => {
  const lat = Number((document.getElementById("lat") as HTMLInputElement).value);
  const lon = Number((document.getElementById("lon") as HTMLInputElement).value);
  const height = Number((document.getElementById("height") as HTMLInputElement).value);
  const modelUrl = (document.getElementById("model") as HTMLInputElement).value;

  tilesetLoader.loadTile(
    { lat, lon, height, modelUrl },
    engine.scene
  );
});
