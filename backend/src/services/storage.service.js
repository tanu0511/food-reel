const ImageKit = require("imagekit");

const hasImageKitConfig = Boolean(
    process.env.IMAGEKIT_PUBLIC_KEY &&
    process.env.IMAGEKIT_PRIVATE_KEY &&
    process.env.IMAGEKIT_URL_ENDPOINT
);

const imagekit = hasImageKitConfig
    ? new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    })
    : null;

async function uploadFile(file, fileName) {
    if (!imagekit) {
        return {
            url: `https://placeholder.local/${fileName}`,
            mock: true
        };
    }

    try {
        const result = await imagekit.upload({
            file,
            fileName
        });
        return result;
    } catch (error) {
        console.error("ImageKit upload failed", error);
        return {
            url: `https://placeholder.local/${fileName}`,
            mock: true,
            error: error.message
        };
    }
}

module.exports = {
    uploadFile
};