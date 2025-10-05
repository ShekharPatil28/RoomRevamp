import React from 'react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import ReactBeforeSliderComponent from 'react-before-after-slider-component';
import 'react-before-after-slider-component/dist/build.css';
import { Button } from '@/components/ui/button';

function AiOutputDialog({ openDialog,closeDialog,orgImage,aiImage }) {
    return (
        <div>
            <AlertDialog open={openDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle> Result:</AlertDialogTitle>
                        <ReactBeforeSliderComponent
                            firstImage={{
                                imageUrl: aiImage,
                            }}
                            secondImage={{
                                imageUrl: orgImage,
                            }}
                        />
                        <Button onClick={closeDialog}>Close</Button>
                    </AlertDialogHeader>

                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

export default AiOutputDialog
