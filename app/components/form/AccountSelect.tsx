"use client";
import { LedgerAccount } from "@/types/models";
import { formatAccountName } from "@/utils/account-name";
import { Select } from "@mantine/core";

type props = {
  accounts: readonly LedgerAccount[];
  selectedAccount: string;
  label: string;
  onChange: (value: string) => void;
};
export function AccountSelect({
  accounts,
  selectedAccount,
  onChange,
  label,
}: props) {
  const data = accounts.map((account) => ({
    value: account.account.id,
    label: formatAccountName(account.account.name),
  }));
  return (
    <Select
      label={label}
      searchable
      data={data}
      value={selectedAccount || null}
      onChange={(value) => onChange(value ?? "")}
      nothingFoundMessage="No accounts found"
    />
  );
}
