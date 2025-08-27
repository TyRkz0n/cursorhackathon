import Image from "next/image";

// Mock data for events - in a real app, this would come from a database
const events = [
  {
    id: 1,
    title: "Cursor Estonia Hackathon",
    date: "2025-08-27",
    status: "current",
    description: "Build amazing projects with AI-powered development tools",
    location: "Tallinn, Estonia",
    participants: 12,
    projects: [
      {
        teamName: "AI Innovators",
        description: "Building a smart code review assistant",
        members: ["John Doe", "Jane Smith"]
      },
      {
        teamName: "DevTools Masters",
        description: "Creating a collaborative debugging platform",
        members: ["Alice Johnson", "Bob Wilson"]
      }
    ]
  },
  {
    id: 2,
    title: "Cursor Python Club Meetup",
    date: "2025-08-15",
    status: "past",
    description: "Monthly gathering of Python enthusiasts using Cursor IDE",
    location: "Online",
    participants: 25,
    projects: [
      {
        teamName: "Data Wizards",
        description: "ML-powered data analysis toolkit",
        members: ["Sarah Lee", "Mike Chen", "Emma Davis"]
      }
    ]
  },
  {
    id: 3,
    title: "AI Code Challenge",
    date: "2025-09-10",
    status: "upcoming",
    description: "Competitive programming with AI assistance",
    location: "Riga, Latvia",
    participants: 0,
    projects: []
  }
];

type Event = typeof events[0];

function EventCard({ event }: { event: Event }) {
  const statusColors = {
    current: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
    past: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300",
    upcoming: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold">{event.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[event.status as keyof typeof statusColors]}`}>
          {event.status === 'current' ? 'Live' : event.status === 'past' ? 'Completed' : 'Upcoming'}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
        <div className="flex items-center gap-2">
          <span>📅</span>
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>📍</span>
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>👥</span>
          <span>{event.participants} participants</span>
        </div>
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-4">{event.description}</p>

      {event.projects.length > 0 && (
        <div>
          <h4 className="font-medium mb-2">Projects ({event.projects.length})</h4>
          <div className="space-y-2">
            {event.projects.slice(0, 2).map((project, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
                <div className="font-medium text-sm">{project.teamName}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">{project.description}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Team: {project.members.join(", ")}
                </div>
              </div>
            ))}
            {event.projects.length > 2 && (
              <div className="text-xs text-gray-500 text-center">
                +{event.projects.length - 2} more projects
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        {event.status === 'current' && (
          <a href="/connect" className="btn btn-login text-sm">Join Event</a>
        )}
        {event.status === 'upcoming' && (
          <a href="/register" className="btn btn-register text-sm">Register</a>
        )}
        {event.projects.length > 0 && (
          <a href="/projects" className="btn text-sm bg-gray-200 hover:bg-gray-300 text-gray-700">View All Projects</a>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const currentEvents = events.filter(e => e.status === "current");
  const pastEvents = events.filter(e => e.status === "past");
  const upcomingEvents = events.filter(e => e.status === "upcoming");

  return (
    <div className="font-sans min-h-screen">
      {/* Header */}
      <header className="w-full flex justify-between items-center gap-4 px-6 py-4 custom-header dark:custom-header-dark">
        <div className="flex items-center gap-3">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Hackathon Hub"
            width={120}
            height={24}
          />
          <span className="text-xl font-bold">Hackathon Hub</span>
        </div>
        <div className="flex gap-3">
          <a href="/projects" className="btn bg-gray-600 hover:bg-gray-700 text-white">Projects</a>
          <a href="/connect" className="btn btn-login">Connect with us!</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Welcome to Hackathon Hub</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover hackathons, connect with developers, and build amazing projects together
          </p>
        </div>

        {/* Current Events */}
        {currentEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-green-600">🔥 Current Events</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {currentEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-blue-600">📅 Upcoming Events</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        )}

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-600">📚 Past Events</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="bg-gray-50 dark:bg-gray-900 py-8 px-6 mt-16">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-6 justify-center items-center text-sm">
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="#"
          >
            <Image
              aria-hidden
              src="/file.svg"
              alt="File icon"
              width={16}
              height={16}
            />
            Documentation
          </a>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="/connect"
          >
            <Image
              aria-hidden
              src="/window.svg"
              alt="Connect icon"
              width={16}
              height={16}
            />
            Connect with Developers
          </a>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/globe.svg"
              alt="Globe icon"
              width={16}
              height={16}
            />
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
