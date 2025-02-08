import React from 'react'
import HeadingTitle from 'components/latest/HeadingTitle';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DropdownOption {
  label: string;
}
interface NFTBrandSectionProps {
  title: string;
  className?: string;
  sectionTitle: string;
  selectedValue: string;
  setSelectedValue: (value: string) => void;
  dropdownOptions: DropdownOption[];
  children?: React.ReactNode;
}

const NFTBrandSection = ({
  title,
  sectionTitle,
  selectedValue,
  setSelectedValue,
  dropdownOptions,
  children,
}: NFTBrandSectionProps) => {
  return (
    <section className="px-6 flex flex-col gap-5 mt-10">
      <HeadingTitle title={sectionTitle} />
      <div className="dark:bg-secondary-dark bg-white rounded-xl w-full flex flex-col gap-5 p-6">
        <div className="justify-between flex">
          <span className="text-lg font-medium">{title}</span>
          <Select
            defaultValue={selectedValue}
            onValueChange={setSelectedValue}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {dropdownOptions?.map((option, index) => (
                  <SelectItem value={option?.label} key={index}>
                    {option?.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        {children}
      </div>
    </section>
  );
};

export default NFTBrandSection