"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { Rings } from "../ui";

type Props = ({ provider: "youtube"; id: string } | { provider: "facebook"; src: string }) & { title?: string };

// Film laduje sie dopiero po kliknieciu: strona jest szybsza i nie laczy sie z YouTube/Facebookiem bez potrzeby.
export function VideoEmbed(props: Props) {
  const [active, setActive] = useState(false);
  const service = props.provider === "youtube" ? "YouTube" : "Facebook";
  const title = props.title ?? "Film";
  const src =
    props.provider === "youtube" ? `https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0` : props.src;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-linear-to-br from-navy via-navy-2 to-brand">
      {active ? (
        <iframe
          src={src}
          title={`${title} (${service})`}
          allow="autoplay; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex size-full cursor-pointer flex-col items-center justify-center gap-4 p-4 text-white"
        >
          <Rings className="left-1/2 top-1/2 size-[130%] -translate-x-1/2 -translate-y-1/2 text-white/25" />
          <span className="relative grid size-16 place-items-center rounded-full bg-white text-accent shadow-lift transition-transform duration-300 group-hover:scale-110 sm:size-20">
            <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
          </span>
          <span className="relative text-center">
            <span className="block font-display font-bold sm:text-lg">Odtwórz film</span>
            <span className="mt-1 block text-xs text-white/70">Film z serwisu {service} załaduje się po kliknięciu</span>
          </span>
        </button>
      )}
    </div>
  );
}
