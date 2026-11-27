<script setup lang="ts">
import type { Block, Img } from "#shared/content";

type ImageBlock = Extract<Block, { type: "image" }>;
type VideoBlock = Extract<Block, { type: "video" }>;
type Group =
  | { kind: "html"; html: string }
  | { kind: "gallery"; images: Img[] }
  | { kind: "images"; images: ImageBlock[] }
  | { kind: "videos"; videos: VideoBlock[] };

const props = defineProps<{ blocks: Block[]; videoTitle?: string }>();

// Kilka obrazow lub filmow z rzedu uklada sie w siatke, reszta idzie jeden pod drugim.
const groups = computed(() => {
  const out: Group[] = [];
  for (const block of props.blocks) {
    const last = out.at(-1);
    if (block.type === "html") out.push({ kind: "html", html: block.html });
    else if (block.type === "gallery") out.push({ kind: "gallery", images: block.images });
    else if (block.type === "image") {
      if (last?.kind === "images") last.images.push(block);
      else out.push({ kind: "images", images: [block] });
    } else if (last?.kind === "videos") last.videos.push(block);
    else out.push({ kind: "videos", videos: [block] });
  }
  return out;
});
</script>

<template>
  <div class="space-y-6">
    <template v-for="(group, i) in groups" :key="i">
      <Rich v-if="group.kind === 'html'" :html="group.html" />
      <Gallery v-else-if="group.kind === 'gallery'" :images="group.images" columns="sm:grid-cols-2" uncropped />
      <template v-else-if="group.kind === 'images'">
        <Gallery v-if="group.images.length > 1" :images="group.images" columns="sm:grid-cols-2" sizes="(min-width: 768px) 400px, 50vw" />
        <AppImage
          v-else
          :src="group.images[0]!.src"
          :alt="group.images[0]!.alt"
          :width="900"
          :height="600"
          sizes="(min-width: 768px) 640px, 100vw"
          class="mx-auto h-auto max-h-128 w-auto max-w-full rounded-2xl"
        />
      </template>
      <div v-else class="grid gap-4 sm:grid-cols-2">
        <div v-for="(video, v) in group.videos" :key="v" :class="{ 'sm:col-span-2': group.videos.length === 1 }">
          <VideoEmbed
            :provider="video.provider"
            :video-id="video.provider === 'youtube' ? video.id : undefined"
            :src="video.provider === 'facebook' ? video.src : undefined"
            :title="videoTitle"
          />
        </div>
      </div>
    </template>
  </div>
</template>
