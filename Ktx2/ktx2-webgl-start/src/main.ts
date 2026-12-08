import { createQuadRenderer } from "./quad";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
canvas.width = 1280;
canvas.height = 720;
const gl = canvas.getContext("webgl2");
if (!gl) throw new Error("WebGL2 is not supported");

async function loadKtx2File(ktxLib: any, url: string) {
  return {};
}

function createTexture(gl: WebGL2RenderingContext, ktxLib: any, ktxTexture: any) {
  
  return null;
}

async function main(gl: WebGL2RenderingContext) {
  const draw = createQuadRenderer(gl);



  // draw(tex);

  // Until then, just clear the canvas so you can see it.
  gl.clearColor(0.3, 0.6, 0.9, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
}

main(gl).catch((e) => console.error(e));
