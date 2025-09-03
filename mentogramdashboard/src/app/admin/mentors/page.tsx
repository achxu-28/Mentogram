import { MentorsApi } from '@/api/MentorsApi';
import DefaultLayout from '@/components/Layouts/DefaultLaout'
import Mentorslist from '@/components/mentors/Mentorslist'
import React from 'react'
async function getAllMentors(){
  const response:any = await MentorsApi.getAllMentor();
  // console.log("response:",response.data)
  return response.data
}


const page = async () => {
  const response = await getAllMentors();
  const mentors = response;
  // console.log("mentors::",mentors)
  return (
    <div>
      <DefaultLayout>
        <Mentorslist mentors={mentors} />
          
      </DefaultLayout>
      
    </div>
  )
}

export default page
