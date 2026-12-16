import type { APIRoute } from "astro";
import satori from "satori";
// @ts-ignore: no types
import background from "@assets/images/background.png?inline";
import { html } from "satori-html";
import sharp from "sharp";
import logo from "../../public/logos/multiqc_logo_darkbg.png?inline";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const searchParams = new URL(request.url).searchParams;
  const args = Object.fromEntries(searchParams);
  const title = args.title ? args.title : "";
  const html_string = `
  <div class="container wrapper">
    <div class="logo_container">
      <img src="${logo}" style="width: 800px;" />
    </div>
    <div class="text_container">
      ${args.section ? `<div class="section"><h2>${args.section}</h2></div>` : ""}
      <div class="title"><h1>${title}</h1></div>
    </div>
  </div>
  <style>
    .wrapper {
      height: 100%;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      font-weight: 600;
      color: #F8F9FA;
      background-image: url("${background}");
    }
    .logo_container {
      display: flex;
      align-items: center;
      height:40%;
      margin-top: 50px;
      margin-bottom:30px;
    }
    .text_container {
      display: flex;
      flex-direction:column;
      width: 100%;
      align-items: center;
      margin-top:10px;
      margin-bottom: 50px;
      background-color: rgba(0,0,0,0.2);
      border-top: 2px solid #67A3DE66;
      border-bottom: 2px solid #67A3DE66;
    }
    .title {
      display: flex;
      flex-direction:column;
      align-items: center;
      width: 100%;
      padding: 30px 100px;
    }
    .title h1 {
      font-size: 80px;
      font-weight: 500;
      margin: 0;
    }
    .section {
      display: flex;
      flex-direction:column;
      align-items: center;
      width: 100%;
      padding: 30px 100px 0;
      margin-bottom: -10px;
    }
    .section h2 {
      font-size: 40px;
      text-transform: uppercase;
      color: #67A3DE;
      margin: 0;
    }
  </style>`;
  const imageOptions = { site: request.url, width: 1200, height: 630, debug: false };
  const jsx = html(html_string);
  const buffer = await generateImage(jsx, imageOptions);

  return new Response(buffer, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "max-age=31536000, immutable",
    },
  });
};

type ImageOptions = {
  site: string;
  width: number;
  height: number;
  debug?: boolean;
};

async function generateImage(jsx: any, { width, height, debug }: ImageOptions) {
  const roboto500 = await fetch(
    "https://cdn.jsdelivr.net/npm/@fontsource/roboto/files/roboto-latin-500-normal.woff",
  ).then((res) => res.arrayBuffer());
  const svg = await satori(jsx, {
    debug: debug,
    width: width,
    height: height,
    fonts: [
      {
        name: "Roboto",
        data: roboto500,
        weight: 500,
        style: "normal",
      },
    ],
  });

  return await sharp(Buffer.from(svg)).png().toBuffer();
}
