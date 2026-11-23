"use client"
import { UserInfo } from "@/types/user";
import { createContext, useContext } from "react";

const UserContext = createContext<UserInfo | null>(null);

export function UserProvider({
  userInfo,
  children,
}: {
  userInfo: UserInfo | null;
  children: React.ReactNode;
}) {
  return (
    <UserContext.Provider value={userInfo}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
