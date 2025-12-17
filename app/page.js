import { getServerSession } from "next-auth/next";
import { authOptions } from "./api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Home Page</h1>

      {session ? (
        <div>
          <p>Signed in as {session.user.email}</p>
          <form action="/api/auth/signout" method="POST">
            <button type="submit" style={{ padding: "10px 20px", marginTop: "20px" }}>
              Sign Out
            </button>
          </form>
        </div>
      ) : (
        <div>
          <p>You are not signed in</p>
          <form action="/api/auth/signin/google" method="POST">
            <button type="submit" style={{ padding: "10px 20px", marginTop: "20px" }}>
              Sign In with Google
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
