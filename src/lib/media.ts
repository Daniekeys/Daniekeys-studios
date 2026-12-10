// Every image and film on the site is served from Cloudinary, from one folder.
// To swap a piece of work, upload the new file to the same public ID
// (overwrite) or change the name here.

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "gtvnqv9v";
const FOLDER = "daniekeys-site";

export function img(name: string, width = 2000): string {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${width}/${FOLDER}/${name}`;
}

export function video(name: string): string {
  return `https://res.cloudinary.com/${CLOUD}/video/upload/f_auto:video,q_auto/${FOLDER}/${name}`;
}

// Adaptive stream: Cloudinary makes several quality levels and the player picks one.
export function videoStream(name: string): string {
  return `https://res.cloudinary.com/${CLOUD}/video/upload/sp_auto:maxres_1080p/${FOLDER}/${name}.m3u8`;
}

export type Media =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; stream: string; poster: string; alt: string };

export const image = (name: string, alt: string, width?: number): Media => ({
  kind: "image",
  src: img(name, width),
  alt,
});

export const film = (name: string, alt: string): Media => ({
  kind: "video",
  src: video(name),
  stream: videoStream(name),
  poster: img(`${name}-poster`),
  alt,
});

// Files served from the repo itself (public/media/<project>/), not Cloudinary.
// Used for newer work so it ships with the site.
export const local = (path: string, alt: string): Media => ({ kind: "image", src: path, alt });

export const localFilm = (path: string, poster: string, alt: string): Media => ({
  kind: "video",
  src: path,
  stream: "", // no adaptive stream, the MP4 plays as it is
  poster,
  alt,
});
