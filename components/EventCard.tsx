import Image from "next/image";
import Link from "next/link";

interface Props {
  image?: string; // 👈 make optional
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ image, title, slug, location, date, time }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      
      {/* ✅ SAFE IMAGE RENDER */}
      {image ? (
        <Image
          src={image}
          alt={title}
          width={410}
          height={300}
          id="poster"
          className="h-auto w-full rounded-lg object-cover"
        />
      ) : (
        <div
          style={{
            width: 410,
            height: 300,
            background: "#e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p>No Image</p>
        </div>
      )}

      <div className="flex flex-row gap-2">
        <Image src="/icons/pin.svg" alt="Location icon" width={14} height={14} />
        <p>{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">
        <div>
          <Image
            src="/icons/calendar.svg"
            alt="Calendar icon"
            width={14}
            height={14}
          />
          <p>{date}</p>
        </div>

        <div>
          <Image
            src="/icons/clock.svg"
            alt="Clock icon"
            width={14}
            height={14}
          />
          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
