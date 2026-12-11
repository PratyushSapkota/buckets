import { Transaction } from "@/types/models";

export type SortKey = "account" | "date" | "amount" | "category";
export type SortDirection = "asc" | "desc";

export function sortTransactions(
  transactions: Transaction[],
  sortKey: SortKey,
  sortDirection: SortDirection,
): Transaction[] {
  return [...transactions].sort((a, b) => {
    let comparison = 0;

    switch (sortKey) {
      case "date":
        comparison =
          new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime();
        break;

      case "amount":
        comparison = a.amountMinor - b.amountMinor;
        break;

      case "account":
        comparison = (
          a.isTransfer ? a.accountFromId : a.accountId
        ).localeCompare(b.isTransfer ? b.accountFromId : b.accountId);
        break;

      case "category":
        comparison = a.category.localeCompare(b.category);
        break;
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });
}
