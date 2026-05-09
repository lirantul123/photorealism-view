import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Scene } from 'three';
import { Tile } from './Tile';
import { CoordinateConverter } from '../geo/CoordinateConverter';

export class TilesetLoader {
  private loader = new GLTFLoader();

  loadTile(tile: Tile, scene: Scene) {
    this.loader.load(tile.modelUrl, (gltf) => {
      const pos = CoordinateConverter.latLonToXYZ(
        tile.lat,
        tile.lon,
        tile.height
      );

      gltf.scene.position.set(pos.x, pos.y, pos.z);
      scene.add(gltf.scene);
    });
  }
}
