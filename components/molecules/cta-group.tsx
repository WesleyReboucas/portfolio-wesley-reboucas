import { Button, type ButtonProps } from "@/components/atoms";

type CTAGroupProps = {
  actions: ButtonProps[];
};

export function CTAGroup({ actions }: CTAGroupProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {actions.map((action, index) => (
        <Button
          {...action}
          className={action.className}
          key={"href" in action ? action.href : `${action.children}-${index}`}
        />
      ))}
    </div>
  );
}

