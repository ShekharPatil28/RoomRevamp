"use client"
import React, { useState } from 'react'
import ImageSelection from './_components/ImageSelection'
import RoomType from './_components/RoomType'
import DesignType from './_components/DesignType'
import AdditionalReq from './_components/AdditionalReq'
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { UploadClient } from '@uploadcare/upload-client'
import { uploadcarePublicKey } from '@/config/uploadcareConfig'
import { useUser } from '@clerk/nextjs'
import CustomLoading from './_components/CustomLoading'
import AiOutputDialog from '../_components/AiOutputDialog'


function CreateNew() {

  const {user}=useUser();
  const [formData, setFormData] = useState({});
  const [loading,setLoading]=useState(false);
  const [aiOutputImage,setAiOutputImage]=useState();  
  const [openOutputDialog, setOpenOutputDialog] = useState(false);
  const [orgImage, setOrgImage] = useState();
  // const [outputResult,setOutputResult]=useState();
  const onHandleInputChange = (value, fieldname) => {
    setFormData(prev => ({
      ...prev,
      [fieldname]: value
    }))
    console.log(formData);
  }

  const GenerateAiImage = async () => {
    try {
      setLoading(true);
      const rawImageURL = await SaveRawImageToUploadcare();
      console.log("Image uploaded to:", rawImageURL);

      const payload = {
        imageUrl: rawImageURL,
        roomType: formData?.roomType,
        designType: formData?.designType,
        additionalReq: formData?.additionalReq,
        userEmail:user?.primaryEmailAddress?.emailAddress
      };
      console.log("Sending payload to API:", payload);

      const result = await axios.post('/api/redesign-room', payload);
      console.log("AI Image URL:", result.data.aiImageUrl);
      setAiOutputImage(result.data.aiImageUrl)
      setOpenOutputDialog(true);
      setLoading(false);

    } catch (error) {
      
        alert(`Error: ${error.message}`);
      
    }
  }

  const SaveRawImageToUploadcare = async () => {
    try {
      // Instantiate Uploadcare client
      const client = new UploadClient({ publicKey: uploadcarePublicKey });

      // Upload image 
      const file = formData.image;
      if (!file) throw new Error("No image selected!");

      const result = await client.uploadFile(file);
      setOrgImage(result.cdnUrl);

      // Step 3: Get CDN URL
      return result.cdnUrl; // This is the public URL to the uploaded image

    } catch (error) {
      console.error("Error uploading to Uploadcare:", error);
      throw error;
    }
  }

  return (
    <div>
      <h2 className='font-bold text-4xl text-primary text-center'>Experience the Magic of AI Remodelling</h2>
      <p className='text-center text-gray-500'>
        Transform any room with a click. Select a space, choose a style, and watch as AI instantly reimagines your environment
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 mt-10 gap-10'>
        {/* Image selection */}
        <ImageSelection selectedImage={(value) => onHandleInputChange(value, 'image')} />

        {/* Form Input section */}
        <div>
          <RoomType selectedRoomType={(value) => onHandleInputChange(value, 'roomType')} />
          <DesignType selectedDesignType={(value) => onHandleInputChange(value, 'designType')} />
          <AdditionalReq additionalRequirementInput={(value) => onHandleInputChange(value, 'additionalReq')} />

          <Button className="w-full mt-5" onClick={GenerateAiImage}>Generate</Button>
          <p className='text-sm text-gray-400 mb-52'>Note: 1 Credit will be used to redesign your room</p>
        </div>
      </div>
      <CustomLoading loading={loading} />
      <AiOutputDialog openDialog={openOutputDialog} closeDialog={() => setOpenOutputDialog(false)}  
        orgImage={orgImage}
        aiImage={aiOutputImage}
        />
    </div>
  )
}

export default CreateNew