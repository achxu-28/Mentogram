"use client";
import { MentorsApi } from "@/api/MentorsApi";
import DefaultLayout from "@/components/Layouts/DefaultLaout";
import { storageUrl } from "@/utils/baseurl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import toast from "react-hot-toast";

const MentorsList = ({ mentors }: any) => {
  const router = useRouter();

  async function featuredMentor(mentorId: any) {
    try {
      const response = await MentorsApi.featuredMentor(mentorId);
      if (response.data.success) {
        toast.success(response.data.message);

        router.refresh();
      }
    } catch (errors: any) {
      toast.error(errors?.response?.data?.message || "Something went wrong.");
    }
  }

  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);

  return (
    <div>
     <div className="rounded-lg bg-white p-6 shadow-lg overflow-x-auto">
  <h1 className="mb-4 text-2xl font-semibold">Mentor Details</h1>
  <table className="min-w-[1200px] w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">LinkedIn</th>
              <th className="border border-gray-300 p-2">Phone Number</th>
              <th className="border border-gray-300 p-2">Email</th>
              <th className="border border-gray-300 p-2">Experience</th>
              <th className="border border-gray-300 p-2">Domain</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Certificate Image</th>
              <th className="border border-gray-300 p-2">Profile Photo</th>
              <th className="border border-gray-300 p-2">Company logo</th>
              <th className="border border-gray-300 p-2">Active</th>
            </tr>
          </thead>
          <tbody>
            {mentors.data.map((mentor: any) => (
              <tr key={mentor._id}>
                <td className="border border-gray-300 p-2">{mentor.Name}</td>
                <td className="border border-gray-300 p-2">
                  <a
                    href={mentor.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer text-blue-600 underline"
                  >
                    LinkedIn Profile
                  </a>
                </td>
                <td className="border border-gray-300 p-2">
                  {mentor.phoneNumber}
                </td>
                <td className="border border-gray-300 p-2">{mentor.email}</td>
                <td className="border border-gray-300 p-2">
                  {mentor.Experience}
                </td>
                <td className="border border-gray-300 p-2">{mentor.Domain}</td>
                <td className="border border-gray-300 p-2">
                  {mentor.Description}
                </td>
                <td className="border border-gray-300 p-2">
                  <Image
                    src={storageUrl + mentor.CertificateImage}
                    alt="Certificate Image"
                    width={100}
                    height={100}
                    className="cursor-pointer rounded-lg"
                    onClick={() =>
                      setFullScreenImage(
                        `${storageUrl}${mentor.CertificateImage}`,
                      )
                    }
                  />
                </td>
                <td className="border border-gray-300 p-2">
                  <Image
                    src={storageUrl + mentor.profileImage}
                    alt="Profile Photo"
                    width={100}
                    height={100}
                    className="cursor-pointer rounded-lg"
                    onClick={() =>
                      setFullScreenImage(`${storageUrl}${mentor.profileImage}`)
                    }
                  />
                </td>
                <td className="border border-gray-300 p-2">
                  <Image
                    src={storageUrl + mentor.Comapnylogo}
                    alt="Company Logo"
                    width={100}
                    height={100}
                    className="cursor-pointer rounded-lg"
                    onClick={() =>
                      setFullScreenImage(`${storageUrl}${mentor.Comapnylogo}`)
                    }
                  />
                </td>
                <td className="border border-gray-300 p-2 text-center">
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={mentor.featured}
                      onChange={async () => await featuredMentor(mentor._id)}
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 transition-all peer-checked:bg-blue-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:bg-gray-700"></div>
                    <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-full"></div>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {fullScreenImage && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75"
          onClick={() => setFullScreenImage(null)}
        >
          <Image
            src={fullScreenImage}
            alt="Full Screen Image"
            width={500}
            height={500}
            className="rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default MentorsList;
