import { GameBetItem } from "@/types/types";
import { RadioGroup } from "@headlessui/react";

const CtaPointChoice: React.FC<{
  leftBtnPoint: string;
  rightBtnPoint: string;
  value: string | null;
  onChange: (newValue: string) => void;
  choice: number
}> = ({ leftBtnPoint, rightBtnPoint, value, onChange, choice }) => {
  return (
    <RadioGroup
      value={value}
      onChange={onChange}
      className="flex justify-center font-sans text-xs my-3 font-medium"
    >
      <RadioGroup.Option value={1}>
        {({ checked }) => (
          <button
            className={`${
              checked || choice == 1
                ? "bg-green-500 text-white"
                : "bg-transparent border border-black text-black"
            } 
             mr-2 hover:bg-green-500 hover:text-white py-2 px-5 rounded-3xl`}
          >
            {leftBtnPoint}
          </button>
        )}
      </RadioGroup.Option>
      <RadioGroup.Option value={2}>
        {({ checked }) => (
          <button
            className={`${
              checked || choice == 2
                ? "bg-green-500 text-white"
                : "bg-transparent border border-black text-black"
            } mr-2 hover:bg-green-500 hover:text-white py-2 px-5 rounded-3xl`}
          >
            {rightBtnPoint}
          </button>
        )}
      </RadioGroup.Option>
    </RadioGroup>
  );
};

export default CtaPointChoice;
