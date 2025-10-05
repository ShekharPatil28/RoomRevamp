import { AiGeneratedImage } from "@/config/schema";
import axios from "axios";
import { NextResponse } from "next/server";
import Replicate from "replicate";
import { db } from "@/config/db";

// Replicate API setup
const replicate = new Replicate({
    auth: process.env.NEXT_PUBLIC_REPLICATE_API_TOKEN
});

export async function POST(req) {
    try {
        const { imageUrl, roomType, designType, additionalReq, userEmail } = await req.json();

        const input = {
            image: imageUrl,
            prompt: `A ${roomType} with a ${designType} style interior${additionalReq ? ' ' + additionalReq : ''}`
        };

        
        const output = await replicate.run(
            "adirik/interior-design:76604baddc85b1b4616e1c6475eca080da339c8875bd4996705440484a6eac38",
            { input }
        );

        const aiImageUrl = Array.isArray(output) ? output[0] : output;

        const UPLOADCARE_PUBLIC_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;
        const uploadcareResp = await axios.post(
            "https://upload.uploadcare.com/from_url/",
            new URLSearchParams({
                pub_key: UPLOADCARE_PUBLIC_KEY,
                source_url: aiImageUrl
            }),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        
        let uploadcareUrl;
        if (uploadcareResp.data.file) {
            uploadcareUrl = `https://ucarecdn.com/${uploadcareResp.data.file}/`;
            console.log("Transformed image uploaded to Uploadcare:", uploadcareUrl);
        } else if (uploadcareResp.data.token) {
          
            for (let i = 0; i < 10; i++) {
                await new Promise(res => setTimeout(res, 1000));
                const statusResp = await axios.post(
                    "https://upload.uploadcare.com/from_url/status/",
                    new URLSearchParams({ token: uploadcareResp.data.token }),
                    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
                );
                if (statusResp.data.status === "success") {
                    uploadcareUrl = `https://ucarecdn.com/${statusResp.data.file_id}/`;
                    console.log("Transformed image uploaded to Uploadcare (after polling):", uploadcareUrl);
                    break;
                }
                if (statusResp.data.status === "error") {
                    throw new Error("Uploadcare status error: " + JSON.stringify(statusResp.data));
                }
            }
            
            if (!uploadcareUrl) {
                uploadcareUrl = aiImageUrl;
                console.log("Uploadcare polling timed out, using Replicate URL:", uploadcareUrl);
            }
        } else {
            uploadcareUrl = aiImageUrl;
            console.log("Uploadcare did not return a file or token, using Replicate URL:", uploadcareUrl);
        }

        const dbResult = await db.insert(AiGeneratedImage).values({
            roomType,
            designType,
            orgImage: imageUrl,
            aiImage: uploadcareUrl,
            userEmail
        }).returning({ id: AiGeneratedImage.id });

        console.log("Database result:", dbResult[0]);
        return NextResponse.json({ aiImageUrl: uploadcareUrl, result: dbResult });

    } catch (e) {
    console.error(e); 
    return NextResponse.json({ error: e?.message || JSON.stringify(e) }, { status: 500 });
}
}