"use client";
import { Box, Button, Drawer, Flex, Stack, Title, Text } from "@mantine/core";
import { useLedger } from "./LedgerProvider";
import { formatBalance } from "@/utils/balance";
import { LucidePlus } from "lucide-react";
import { useDisclosure } from "@mantine/hooks";
import { AccountForm } from "../form/AccountForm";
import { LedgerAccount } from "@/types/models";
import { formatAccountName } from "@/utils/account-name";

export function AccountList() {
  const { ledger } = useLedger();
  const [opened, { open, close }] = useDisclosure(false);
  if (ledger == null) return <div>Wait</div>;

  const accountsMap = ledger.accounts;
  const accountsByBucket = new Map<string, LedgerAccount[]>();

  for (const account of accountsMap.values()) {
    const bucket = account.account.bucket;
    if (!accountsByBucket.has(bucket)) {
      accountsByBucket.set(bucket, []);
    }
    accountsByBucket.get(bucket)!.push(account);
  }

  return (
    <Box>
      <Flex align={"center"}>
        <Title size={26} order={1} fw={500}>
          Account Summary
        </Title>
        <Button
          variant="transparent"
          size="compact-sm"
          fullWidth={false}
          onClick={open}
        >
          <LucidePlus />
        </Button>
      </Flex>

      <Stack>
        {[...accountsByBucket.entries()].map(([bucket, accounts]) => (
          <Stack key={bucket} gap="xs">
            <Text fw={600}>{bucket}</Text>
            {accounts.map(({ account, balanceMinor }) => (
              <AccountLine
                key={account.id}
                accountName={account.name}
                accountBalance={balanceMinor}
                accountColor={account.color}
              />
            ))}
          </Stack>
        ))}
      </Stack>

      <Drawer title="Account Create" opened={opened} onClose={close}>
        <AccountForm drawerClose={close} />
      </Drawer>
    </Box>
  );
}

function AccountLine({
  accountName,
  accountBalance,
  accountColor,
}: {
  accountName: string;
  accountBalance: number;
  accountColor: string;
}) {
  return (
    <Flex justify="space-between" align={"center"} pl={"md"}>
      <Flex align={"center"} gap={"0.2rem"}>
        <Box
          w={12}
          h={12}
          bg={accountColor}
          style={{ borderRadius: "50%", flexShrink: 0, border: "1px solid grey" }}
        />
        <Text>{formatAccountName(accountName)}</Text>
      </Flex>
      <Text>{formatBalance(accountBalance)}</Text>
    </Flex>
  );
}
