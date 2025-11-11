"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCurrentUser } from "@/hooks/use-current-user";

export default function Settings() {
  const user = useCurrentUser();
  return (
    <div className="grid gap-4">
      <div className="space-y-2 flex gap-x-2 md:gap-x-5 mb-10">
        <Avatar>
          <AvatarImage
            src={user?.image || "https://github.com/shadcn.png"}
            alt="@shadcn"
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-xl md:text-2xl font-semibold text-black capitalize flex items-center justify-center text-center gap-2">
          Hello {user?.name} !
        </p>
      </div>
      {user &&
        Object.entries(user).map(([key, value]) => {
          if (key === "image" || key === "id") {
            return;
          }
          return (
            <div key={key} className="grid gap-2 ">
              <div className="flex flex-col  sm:flex-row sm:items-center ">
                <Label
                  className="text-black  text-sm font-semibold capitalize min-w-[50px] "
                  htmlFor={key}
                >
                  {key}
                </Label>
                <Input
                  readOnly
                  id="width"
                  defaultValue={value}
                  className="col-span-2 px-0 border-x-0 border-t-0 rounded-none text-sm h-10 text-black  capitalize shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
                />
              </div>
            </div>
          );
        })}
    </div>
  );
}
