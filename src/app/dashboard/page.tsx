import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <img
          src={session?.user?.image || ""}
          alt=""
          className="w-20 h-20 rounded-full mx-auto"
        />

        <p>{session?.user?.name}</p>

        <p>{session?.user?.email}</p>

        <LogoutButton />
      </div>
    </main>
  );
}
