import EventCards from '@/components/EventCards'
import ExploreBtn from '@/components/ExploreBtn'
import { Tilt_Neon } from 'next/font/google'
import { title } from 'process'
import React from 'react'
import { events } from '@/lib/constants'

const page = () => {

  return (
   <section className='flex flex-col'>
      <h1 className='text-center'> The Hub for Every Dev <br /> Event You Can't Miss</h1>
      <p className='text-center mt-5'>Hackthons, Meetups and Conferences, All in One Place</p>
      <ExploreBtn/>

      <div className="mt-20 space-y-7">

        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event)=><li key={event.title}>
            <EventCards title={event.title} image={event.image} slug={event.slug} location={event.location} date={event.date} time={event.time}/>
          </li>)}
        </ul>


      </div>
   </section>
  )
}

export default page
