import { notFound } from "next/navigation";
import Image from "next/image";
import BookingEvent from "@/components/BookingEvent";
import { getSimilarEventsBySlug } from "@/lib/actions/event.action";
import { IEvent } from "@/database/event.model";
import EventCard from "@/components/EventCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailsItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex-row-gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex gap-1.5 flex-wrap">
    {tags.map((tag, i) => (
      <div className="pill" key={i}>
        {tag}
      </div>
    ))}
  </div>
);

const EventDetails = async ({ params }: { params: Promise<{ slug: string }>}) => {
  const { slug } = await params;

  if (!BASE_URL) throw new Error("NEXT_PUBLIC_BASE_URL is missing");

  const request = await fetch(`${BASE_URL}/api/events/${slug}`, {
    cache: "no-store",
  });

  if (!request.ok) return notFound();

  const { event } = await request.json();
  if (!event) return notFound();

  const agenda =
    typeof event.agenda === "string"
      ? JSON.parse(event.agenda)
      : event.agenda;

  const tags =
    typeof event.tags === "string"
      ? JSON.parse(event.tags)
      : event.tags;

  const booking = 10;

  const similarEvents: IEvent[] = await getSimilarEventsBySlug(slug);

  console.log({ similarEvents });

  return (
    <section id="event">
      <div className="header">
        <h1>Event Description</h1>
        <p>{event.description}</p>
      </div>

      <div className="details">
        <div className="content">
          <Image
            src={event.image}
            alt="Event Banner"
            width={800}
            height={800}
            className="banner"
          />

          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{event.overview}</p>
          </section>

          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailsItem icon="/icons/calendar.svg" alt="Calendar" label={event.date} />
            <EventDetailsItem icon="/icons/clock.svg" alt="Clock" label={event.time} />
            <EventDetailsItem icon="/icons/pin.svg" alt="Location" label={event.location} />
            <EventDetailsItem icon="/icons/mode.svg" alt="Mode" label={event.mode} />
            <EventDetailsItem icon="/icons/audience.svg" alt="Audience" label={event.audience} />
          </section>

          <EventAgenda agendaItems={agenda} />

          <section className="flex-col-gap-2">
            <h2>About the Organizer</h2>
            <p>{event.organizer}</p>
          </section>

          <EventTags tags={tags} />
        </div>

        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            <p className="text-sm">
              {booking > 0
                ? `Join ${booking} people who have already booked their spot!`
                : "Be the first to book your spot!"}
            </p>
            <BookingEvent />
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similar Events You May Like</h2>
        <div className="events">
          {similarEvents.map((event) => (
          <EventCard
            key={event._id.toString()}
            image={event.image}
            title={event.title}
            slug={event.slug}
            location={event.location}
            date={event.date}
            time={event.time}
          />
        ))}
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
