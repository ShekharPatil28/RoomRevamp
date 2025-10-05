"use client"
import React from 'react'
import { Button } from '@/components/ui/button';
import { useUser } from '@clerk/nextjs';
import { useState } from 'react';
import EmptyState from './EmptyState';
import Link from 'next/link';
import { AiGeneratedImage } from '@/config/schema';
import { db } from '@/config/db';
import { eq } from 'drizzle-orm';
import { useEffect } from 'react';
import RoomDesignCard from './RoomDesignCard';

function Listing() {
    const { user } = useUser();
    const [userRoomList, setUserRoomList] = useState([]);

    useEffect(() => {
        user&& GetUserRoomList();
    }, [user]);

    const GetUserRoomList=async()=>{
        const result = await db.select().from(AiGeneratedImage)
        .where(eq(AiGeneratedImage.userEmail,user?.primaryEmailAddress?.emailAddress));

        setUserRoomList(result);
        console.log(result);
    }

    return (
        <div className="max-w-screen-xl mx-auto px-6">
            <div className='flex items-center justify-between'>
                <h2 className='font-bold text-3xl'> Hello, {user?.fullName}</h2>
                <Link href={'/dashboard/create-new'}>
                       <Button>+ Redesign Room</Button>
                </Link>
            </div>

            {userRoomList?.length == 0 ?
                <EmptyState />
                :
                <div className='mt-10' >
                    <h2 className='font-medium text-primary text-xl mb-10'>AI Room Studio</h2>
                    {/* Listing */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">

                        {userRoomList.map((room,index) => (
                            <RoomDesignCard key ={ index } room={room} />
                        ))}
                    </div>
                </div>
            }
        </div>
    )
}

export default Listing
