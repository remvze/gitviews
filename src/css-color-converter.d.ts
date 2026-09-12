declare module "css-color-converter" {
  interface CssColor {
    toRgbaArray(): [number, number, number, number];
  }

  export function fromString(color: string): CssColor | null;
}
