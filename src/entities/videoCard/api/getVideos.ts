import { I_VideoModel } from "../model/video.model";

export const getVideos = async (): Promise<I_VideoModel[]> => {
  const query = `query{getAll{id, title, thumbnail}}`;

  const serverResponse = await (
    await fetch("http://localhost:3000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
  ).json();

  const videoArray: I_VideoModel[] = serverResponse.data.getAll.map(
    (video: I_VideoModel) => {
      return {
        id: video.id,
        title: video.title,
        thumbnail: video.thumbnail,
      };
    }
  );

  return videoArray;
};
