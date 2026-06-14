import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import pngToIco from "png-to-ico";
import sharp from "sharp";

const publicDir = "public";
const logoCandidates = [
  "logo.png",
  "logo.jpg",
  "logo.jpeg",
  "logo.webp",
  "logo.svg",
];

function findLogo() {
  for (const name of logoCandidates) {
    const path = join(publicDir, name);
    if (existsSync(path)) {
      return path;
    }
  }
  return null;
}

function createFallbackSvg(size) {
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${Math.round(size * 0.2)}" fill="#0f172a"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
        font-family="Arial, sans-serif" font-weight="700" font-size="${Math.round(size * 0.45)}" fill="#f8fafc">W</text>
</svg>`;
}

async function pngAtSize(source, size) {
  if (source) {
    return source
      .clone()
      .resize(size, size, {
        fit: "contain",
        background: { r: 255, g: 255, b: 255, alpha: 0 },
      })
      .png()
      .toBuffer();
  }

  return sharp(Buffer.from(createFallbackSvg(size))).png().toBuffer();
}

async function main() {
  const logoPath = findLogo();
  const source = logoPath ? sharp(readFileSync(logoPath)) : null;
  const sizes = [16, 32, 48];
  const pngBuffers = await Promise.all(
    sizes.map((size) => pngAtSize(source, size)),
  );
  const ico = await pngToIco(pngBuffers);

  writeFileSync(join(publicDir, "favicon.ico"), ico);
  writeFileSync(join("src", "app", "favicon.ico"), ico);

  console.log(
    logoPath
      ? `Generated favicon.ico from ${logoPath}`
      : "Generated favicon.ico (no logo found in public/, used fallback)",
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
