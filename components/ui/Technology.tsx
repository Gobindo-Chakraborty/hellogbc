type TechnologyProps = {
  Path: React.ComponentType<{ className: string }>;
  name: string;
};

export default function Technology({ Path, name }: TechnologyProps) {
  return (
    <span className="bg-soft-light-bg border-secondary-border flex w-max shrink-0 items-center gap-1.25 rounded-full border px-2.25 py-1.5 sm:gap-2.5 sm:px-3.75 sm:py-1.75">
      <Path className="h-3 w-auto sm:h-4.75 lg:max-2xl:h-3" />
      <span className="text-primary-text text-[10px] font-medium sm:text-[14px] lg:max-2xl:text-[10px]">
        {name}
      </span>
    </span>
  );
}
