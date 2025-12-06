import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

const uploadOnCloudinary = async (localFilePath) => {
    // CORRECT: Configure Cloudinary inside the function
    cloudinary.config({ 
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
      api_key: process.env.CLOUDINARY_API_KEY, 
      api_secret: process.env.CLOUDINARY_API_SECRET 
    });

    try {
        if (!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            folder: "hirehelper_tasks",
            resource_type: "auto" 
        });
        console.log("Cloudinary upload response:", response);
        fs.unlinkSync(localFilePath);
        
        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath); 
        console.error("Cloudinary Upload Error:", error);
        return null;
    }
}

export { uploadOnCloudinary };