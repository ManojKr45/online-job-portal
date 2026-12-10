
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import API from "@/lib/axios";

const Profile = () => {
    const { authUser, setAuthUser } = useAuth();

    const [input, setInput] = useState({
        fullname: authUser?.fullname || "",
        email: authUser?.email || "",
        phoneNumber: authUser?.phoneNumber || "",
        bio: authUser?.profile?.bio || "",
        skills: authUser?.profile?.skills?.join(", ") || "",
    });

    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (authUser) {
            setInput({
                fullname: authUser.fullname || "",
                email: authUser.email || "",
                phoneNumber: authUser.phoneNumber || "",
                bio: authUser.profile?.bio || "",
                skills: authUser.profile?.skills?.join(", ") || "",
            });
        }
    }, [authUser]);

    const changeHandler = (e) => {
        setInput({
            ...input,
            [e.target.name]: e.target.value,
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        Object.entries(input).forEach(([key, value]) => {
            formData.append(key, value);
        });

        if (resume) {
            formData.append("file", resume);
        }

        try {
            setLoading(true);

            const response = await API.post(
                "/user/profile/update",
                formData
            );

            if (response.data.success) {
                setAuthUser(response.data.user);
                alert("Profile updated successfully!");
            }
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
                <h1 className="mb-6 text-2xl font-bold">
                    My Profile
                </h1>

                <form onSubmit={submitHandler} className="space-y-4">
                    {Object.entries(input).map(([key, value]) => (
                        <div key={key}>
                            <label className="mb-1 block font-medium capitalize">
                                {key}
                            </label>

                            <input
                                type="text"
                                name={key}
                                value={value}
                                onChange={changeHandler}
                                className="w-full rounded-lg border p-3"
                            />
                        </div>
                    ))}

                    <div>
                       <label className="mb-2 block font-medium">
                           Upload Resume
                       </label>
                   
                       {authUser?.profile?.resume && (
                           <div className="mb-3 rounded-lg border bg-gray-50 p-3">
                               <p className="text-sm font-medium">
                                   Current Resume:
                               </p>
                   
                               <p className="mt-1 text-sm text-gray-600">
                                   {authUser.profile.resumeOriginalName || "Uploaded Resume"}
                               </p>
                   
                               <a
                                   href={authUser.profile.resume}
                                   target="_blank"
                                   rel="noreferrer"
                                   className="mt-2 inline-block text-blue-600 underline"
                               >
                                   View Resume
                               </a>
                           </div>
                       )}
                   
                       <input
                           type="file"
                           accept=".pdf,.doc,.docx"
                           onChange={(e) =>
                               setResume(e.target.files[0] || null)
                           }
                       />
                   </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-50"
                    >
                        {loading ? "Updating..." : "Update Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
