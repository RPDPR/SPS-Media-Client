import { I_VideoModel } from "../model/video.model";

export const getVideoById = async (id: string): Promise<I_VideoModel> => {
  const query = `query{getById(id: "${id}"){id, title, thumbnail}}`;

  const serverResponse = await (
    await fetch("http://localhost:3000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })
  ).json();

  const video: I_VideoModel = {
    id: serverResponse.data.getById.id,
    title: serverResponse.data.getById.title,
    thumbnail: serverResponse.data.getById.thumbnail,
  };

  console.log(video);

  return video;
};
