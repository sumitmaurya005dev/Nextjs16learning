'use client'
import Image from 'next/image';
import Link from 'next/link';
import posthog from 'posthog-js';

interface Props{
    title: string;
    image:string;
    slug:string;
    location:string;
    date:string;
    time:string;
}
const EventCards = ({title,image,location,date,time,slug}:Props) => {
  const handleEventCardClick = () => {
    posthog.capture('event_card_clicked', {
      event_title: title,
      event_slug: slug,
      event_location: location,
      event_date: date,
      event_time: time,
    });
  };

  return (
    <Link href={`/events`} id='event-card' onClick={handleEventCardClick}>
        <Image src ={image} height={300} width={410} alt={title} className="poster"/>
            <div className="details flex gap-2">
                <p className="location flex items-center gap-1"><Image src="/icons/pin.svg" height={10} width={10} alt='location'/>{location}</p>
                <p className="date-time flex items-center gap-1"><Image src="/icons/calendar.svg" height={10} width={10} alt='location'/>{date} | {time}</p>
            </div>

        <p className="title">{title}</p>
    </Link>
  )
}

export default EventCards
