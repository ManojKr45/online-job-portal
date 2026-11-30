
const getDataUri = (file) => {
    if (!file) {
        throw new Error("No file uploaded");
    }

    const base64 = file.buffer.toString("base64");

    return {
        content: `data:${file.mimetype};base64,${base64}`
    };
};

export default getDataUri;
