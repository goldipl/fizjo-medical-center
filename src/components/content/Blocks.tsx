import Image from "next/image";
import type { ReactNode } from "react";
import type { Block } from "@/lib/content";
import { Gallery } from "./Gallery";
import { VideoEmbed } from "./VideoEmbed";

type ImageBlock = Extract<Block, { type: "image" }>;
type VideoBlock = Extract<Block, { type: "video" }>;

// Tresci pochodza z wlasnych plikow content/*.json (przeniesione ze starej strony), nie od uzytkownikow.
export function Rich({ html }: { html: string }) {
  return <div className="rich" dangerouslySetInnerHTML={{ __html: html }} />;
}

// Kilka obrazow lub filmow z rzedu uklada sie w siatke, reszta idzie jeden pod drugim.
export function Blocks({ blocks, videoTitle }: { blocks: Block[]; videoTitle?: string }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "html") {
      out.push(<Rich key={i} html={block.html} />);
    } else if (block.type === "gallery") {
      out.push(<Gallery key={i} images={block.images} columns="sm:grid-cols-2" uncropped />);
    } else if (block.type === "image") {
      const run: ImageBlock[] = [];
      while (blocks[i]?.type === "image") run.push(blocks[i++] as ImageBlock);
      i--;
      out.push(
        run.length > 1 ? (
          <Gallery key={i} images={run} columns="sm:grid-cols-2" sizes="(min-width: 768px) 400px, 50vw" />
        ) : (
          <Image
            key={i}
            src={run[0].src}
            alt={run[0].alt}
            width={900}
            height={600}
            sizes="(min-width: 768px) 640px, 100vw"
            className="mx-auto h-auto max-h-128 w-auto max-w-full rounded-2xl"
          />
        ),
      );
    } else {
      const run: VideoBlock[] = [];
      while (blocks[i]?.type === "video") run.push(blocks[i++] as VideoBlock);
      i--;
      out.push(
        <div key={i} className="grid gap-4 sm:grid-cols-2">
          {run.map((video, v) => (
            <div key={v} className={run.length === 1 ? "sm:col-span-2" : undefined}>
              <VideoEmbed {...video} title={videoTitle} />
            </div>
          ))}
        </div>,
      );
    }
  }
  return <div className="space-y-6">{out}</div>;
}
