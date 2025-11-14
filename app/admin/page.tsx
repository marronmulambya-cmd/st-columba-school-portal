import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Users, GraduationCap, BookOpen, Calendar } from "lucide-react";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/login");
  }

  // Get system statistics
  const [
    totalUsers,
    totalStudents,
    totalTeachers,
    totalClasses,
    recentAnnouncements,
    upcomingEvents,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.student.count(),
    prisma.teacher.count(),
    prisma.class.count(),
    prisma.announcement.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        author: true,
      },
    }),
    prisma.event.findMany({
      where: {
        startDate: {
          gte: new Date(),
        },
      },
      take: 5,
      orderBy: { startDate: "asc" },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">System Overview and Management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={totalUsers.toString()}
          icon={<Users className="h-8 w-8 text-blue-600" />}
          color="bg-blue-50"
        />
        <StatCard
          title="Students"
          value={totalStudents.toString()}
          icon={<GraduationCap className="h-8 w-8 text-green-600" />}
          color="bg-green-50"
        />
        <StatCard
          title="Teachers"
          value={totalTeachers.toString()}
          icon={<Users className="h-8 w-8 text-purple-600" />}
          color="bg-purple-50"
        />
        <StatCard
          title="Classes"
          value={totalClasses.toString()}
          icon={<BookOpen className="h-8 w-8 text-orange-600" />}
          color="bg-orange-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Announcements */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Announcements</h2>
          {recentAnnouncements.length > 0 ? (
            <div className="space-y-3">
              {recentAnnouncements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <h3 className="font-medium text-gray-900 mb-1">{announcement.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-500">By {announcement.author.name}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No announcements yet</p>
          )}
        </div>

        {/* Upcoming Events */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">{event.title}</h3>
                      <p className="text-sm text-gray-600">{event.description || "No description"}</p>
                    </div>
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded">
                      {event.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(event.startDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No upcoming events</p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QuickActionButton
            href="/admin/users"
            icon={<Users className="h-6 w-6" />}
            label="Manage Users"
          />
          <QuickActionButton
            href="/admin/announcements"
            icon={<Users className="h-6 w-6" />}
            label="Create Announcement"
          />
          <QuickActionButton
            href="/admin/calendar"
            icon={<Calendar className="h-6 w-6" />}
            label="Add Event"
          />
          <QuickActionButton
            href="/admin/settings"
            icon={<Users className="h-6 w-6" />}
            label="System Settings"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>{icon}</div>
      </div>
    </div>
  );
}

function QuickActionButton({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
    >
      <div className="text-primary-600 mb-2">{icon}</div>
      <span className="text-sm font-medium text-gray-900 text-center">{label}</span>
    </a>
  );
}
