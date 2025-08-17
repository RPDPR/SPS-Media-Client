import { FC } from "react";
import { VideoCard } from "@/entities/videoCard/index";
import { getVideos } from "@/entities/videoCard/index";
import Link from "next/link";
// import { getVideoById } from "@/entities/videoCard/index";

// export const videoData = [
//   {
//     id: 1,
//     name: "Nikita",
//   },
//   {
//     id: 2,
//     name: "Nikita 2",
//   },
//   {
//     id: 3,
//     name: "Nikita 3",
//   },
//   {
//     id: 4,
//     name: "Nikita 4",
//   },
//   {
//     id: 5,
//     name: "Nikita 5",
//   },
//   {
//     id: 6,
//     name: "Nikita 6",
//   },
//   {
//     id: 7,
//     name: "Nikita 7",
//   },
//   {
//     id: 8,
//     name: "Nikita 8",
//   },
//   {
//     id: 9,
//     name: "Nikita 9",
//   },
//   {
//     id: 10,
//     name: "Nikita 10",
//   },
//   {
//     id: 11,
//     name: "Nikita 11",
//   },
//   {
//     id: 12,
//     name: "Nikita 12",
//   },
//   {
//     id: 13,
//     name: "Nikita 13",
//   },
//   {
//     id: 14,
//     name: "Nikita 14",
//   },
//   {
//     id: 15,
//     name: "Nikita 15",
//   },
//   {
//     id: 16,
//     name: "Nikita 16",
//   },
// ];

export const VideoList: FC = async () => {
  const videoArray = await getVideos();
  // videoData.push(await getVideoById("cmef5gufd004ac97g6udfk77w"));

  return (
    <div className="w-full h-full grid grid-cols-4 grid-rows-4 gap-4">
      {videoArray.map((video) => {
        return (
          <div key={`div-videoCard-${video.id ?? "unknown"}`}>
            <div className="cursor-pointer mb-2">
              <Link href={`/videos/${video.id}`}>
                <VideoCard key={`videoCard-${video.id ?? "unknown"}`} />
              </Link>
            </div>
            <div className="cursor-pointer">
              <Link href={`/videos/${video.id}`}>
                <h2 className="px-3 text-white">{video.title}</h2>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};
