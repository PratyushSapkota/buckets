"use client"
export function formatAccountName(accountName: string) {
  if (accountName == "") return "";
  return `${accountName[0].toUpperCase()}${accountName.slice(1).replaceAll("-", " ")}`;
}
