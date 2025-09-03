import axiosClient from "./config/axiosConfig";

export const MentorsApi = {
  getAllMentor: async function () {
    return await axiosClient.get("mentors/get-all", {});
  },

  featuredMentor: async function (id: string) {
    return await axiosClient.put(`mentors/featured/${id}`, {});
  },
};
