const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, Filename) {
    try {
        const result = await imagekit.files.upload({
            file: file,
            fileName: Filename,
            folder: "/food-videos"
        });
        return result;
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    imagekit,
    uploadFile
};