"use client";
import { Autocomplete } from "@mantine/core";

type Props = {
  categories: ReadonlySet<string>;
  label: string;
  selectedValue: string;
  onChange: (value: string) => void;
};
export function CategorySelect({
  categories,
  label,
  selectedValue,
  onChange,
}: Props) {
  const data = Array.from(categories);
  console.log("Search", data);
  return (
    <Autocomplete
      label={label}
      data={data}
      value={selectedValue}
      onChange={onChange}
    />
  );
}
