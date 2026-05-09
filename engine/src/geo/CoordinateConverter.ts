export class CoordinateConverter {
  private static SCALE = 1000;

  static latLonToXYZ(lat: number, lon: number, height: number = 0) {
    const x = lon * this.SCALE;
    const z = lat * this.SCALE;
    const y = height;

    return { x, y, z };
  }
}
