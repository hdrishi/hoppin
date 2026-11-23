import { UserProvider } from "@/context/UserContext";
import { UserInfo } from "@/types/user";
import { headers } from "next/headers";
import React from "react";

export default async function UserProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const header = await headers();

  const user: UserInfo = {
    name: header.get("app-user-name") ?? "",
    email: header.get("app-user-email") ?? "",
    picture: header.get("app-user-avatar") ?? "",
  };

  return <UserProvider userInfo={user}>{children}</UserProvider>;
}
