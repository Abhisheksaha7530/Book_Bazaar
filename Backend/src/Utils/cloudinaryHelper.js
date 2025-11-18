// Backend/Utils/cloudinaryHelper.js
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (Buffer, folder='books') => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: 'image',
                transformation: [
                    { width: 800, height: 800, crop: "limit" }, 
                    { quality: "auto" }, 
                    {format: "auto"} 
                ],
            },
            (error, result) => {
                if(error){
                    reject(error);
                }else{
                    resolve(result.secure_url);
                }
            }
        );
        streamifier.createReadStream(Buffer).pipe(stream);
    })
}

const deleteFromCloudinary = async (imgaeUrl) => {
    try {
        const publicId = imgaeUrl.split('/').pop().split('.')[0];
        const result = await cloudinary.uploader.destroy(`book/${publicId}`);
        return result;
    }
    catch (error) {
        console.error("Error deleting image from Cloudinary:", error);
        throw error;
    }
}

module.exports = {
    uploadToCloudinary,
    deleteFromCloudinary,
};