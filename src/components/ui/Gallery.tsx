"use client";
import { useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import Photo from "./Photo";
export default function Gallery({
  photos,
  label,
}: {
  photos: readonly string[];
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    [index, set] = useState(0),
    single = photos.length === 1;
  return (
    <div
      className={
        single ? "w-full leading-none" : "grid grid-cols-2 lg:grid-cols-5 gap-3"
      }
    >
      {photos.map((src, i) => (
        <button
          className={
            "group relative w-full p-0 overflow-hidden rounded-xl bg-brand-50 " +
            (single ? "aspect-[4/3] rounded-none" : "aspect-square")
          }
          key={i}
          aria-label={"Enlarge " + label + " " + (i + 1)}
          onClick={() => {
            set(i);
            ref.current?.showModal();
          }}
        >
          <span className="absolute inset-0 transition duration-300 group-hover:scale-110">
            <Photo src={src} alt={label + " " + (i + 1)} contain={single} />
          </span>
          <ZoomIn
            className="absolute bottom-2 right-2 bg-wine/80 rounded-full p-1"
            size={26}
          />
        </button>
      ))}
      <Lightbox
        dialog={ref}
        label={label + " " + (index + 1)}
        src={photos[index]}
        index={index}
      />
    </div>
  );
}

function Lightbox({
  dialog,
  label,
  src,
  index,
}: {
  dialog: React.RefObject<HTMLDialogElement | null>;
  label: string;
  src: string;
  index: number;
}) {
  return (
    <dialog
      aria-label={label}
      className="m-auto rounded-3xl backdrop:bg-brand-900/80"
      ref={dialog}
    >
      <div className="relative w-[90vw] max-w-5xl h-[80vh]">
        <Photo key={index} src={src} alt={label} contain />
        <button
          aria-label="Close"
          className="absolute right-3 top-3 p-3"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
      </div>
    </dialog>
  );
}
