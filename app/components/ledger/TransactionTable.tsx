"use client";

import {
  Loader,
  Table,
  Menu,
  UnstyledButton,
  Button,
  Group,
  Text,
} from "@mantine/core";
import type { AccountId } from "@/types/models";
import { formatBalance } from "@/utils/balance";
import { useLedger } from "./LedgerProvider";
import { formatAccountName } from "@/utils/account-name";
import {
  ChevronsUpDownIcon,
  ChevronsUpIcon,
  ChevronsDownIcon,
} from "lucide-react";
import {
  sortTransactions,
  SortKey,
  SortDirection,
} from "@/utils/transaction-sorter";
import { useState } from "react";

function SortableHeader({
  header,
  sortKey,
  activeSortKey,
  sortDirection,
  onSort,
}: {
  header: string;
  sortKey: SortKey;
  activeSortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}) {
  const IconSize = 15;
  const isActive = sortKey === activeSortKey;
  const Icon = isActive
    ? sortDirection === "asc"
      ? ChevronsDownIcon
      : ChevronsUpIcon
    : ChevronsUpDownIcon;

  return (
    <Table.Th>
      <UnstyledButton w="100%" onClick={() => onSort(sortKey)}>
        <Group wrap="nowrap" justify="space-between">
          <Text>{header}</Text>
          <Icon size={IconSize} />
        </Group>
      </UnstyledButton>
    </Table.Th>
  );
}
type TransactionAccountProp =
  | { isTransfer: true; accountFrom: string; accountTo: string }
  | { isTransfer: false; account: string };

type TransactionRowProps = {
  isoDate: string;
  amountMinor: number;
  accountLabel: string;
  category: string;
  description: string;
};
function TransactionRow({
  isoDate,
  amountMinor,
  accountLabel,
  category,
  description,
}: TransactionRowProps) {
  return (
    <Menu>
      <Menu.Target>
        <Table.Tr>
          <Table.Td>
            <time dateTime={isoDate}>
              {new Date(isoDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </Table.Td>

          <Table.Td>{formatBalance(amountMinor).toFixed(2)}</Table.Td>

          <Table.Td>{accountLabel}</Table.Td>
          <Table.Td>{category}</Table.Td>
          <Table.Td>{description}</Table.Td>
        </Table.Tr>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item disabled>Delete</Menu.Item>
        <Menu.Item disabled>Edit</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export function TransactionTable() {
  const { ledger } = useLedger();
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  if (ledger == null) return <Loader aria-label="Loading transactions" />;

  function handleSort(key: SortKey) {
    // flip direction
    if (key === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    }
    // change key
    else {
      setSortKey(key);
      setSortDirection("desc");
    }
  }

  const sortedTransactions = sortTransactions(
    Array.from(ledger.transactions.values(), (entry) => entry.transaction),
    sortKey,
    sortDirection,
  );

  const getAccountName = (id: AccountId): string =>
    formatAccountName(
      ledger.accounts.get(id)?.account.name ?? `Unknown account (${id})`,
    );

  const getAccountLabel = (prop: TransactionAccountProp): string =>
    prop.isTransfer
      ? [prop.accountFrom, prop.accountTo]
          .map((id) => getAccountName(id as AccountId))
          .join(" → ")
      : getAccountName(prop.account as AccountId);

  return (
    <Table
      aria-label="Transactions"
      withRowBorders={false}
      layout="fixed"
      striped
      highlightOnHover
    >
      <Table.Thead>
        <Table.Tr>
          <SortableHeader
            header="Date"
            sortKey="date"
            activeSortKey={sortKey}
            onSort={handleSort}
            sortDirection={sortDirection}
          />
          <SortableHeader
            header="Amount"
            sortKey="amount"
            activeSortKey={sortKey}
            onSort={handleSort}
            sortDirection={sortDirection}
          />
          <SortableHeader
            header="Account"
            sortKey="account"
            activeSortKey={sortKey}
            onSort={handleSort}
            sortDirection={sortDirection}
          />
          <SortableHeader
            header="Category"
            sortKey="category"
            activeSortKey={sortKey}
            onSort={handleSort}
            sortDirection={sortDirection}
          />

          <Table.Th>
            <Text>Description</Text>
          </Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {sortedTransactions.length > 0 ? (
          sortedTransactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              isoDate={transaction.isoDate}
              amountMinor={transaction.amountMinor}
              category={transaction.category}
              description={transaction.description}
              accountLabel={getAccountLabel(
                transaction.isTransfer
                  ? {
                      isTransfer: true,
                      accountFrom: transaction.accountFromId,
                      accountTo: transaction.accountToId,
                    }
                  : {
                      isTransfer: false,
                      account: transaction.accountId,
                    },
              )}
            />
          ))
        ) : (
          <Table.Tr>
            <Table.Td colSpan={5}>No transactions yet.</Table.Td>
          </Table.Tr>
        )}
      </Table.Tbody>
    </Table>
  );
}
