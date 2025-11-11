import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCurrentUser } from "@/hooks/use-current-user";
import Settings from "./Settings";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

import { UpdateProfileModal } from "./UpdateProfileModal";
import SignOutBtn from "@/components/SignOutBtn";

export default function Menu() {
  const user = useCurrentUser();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button>
          <Avatar>
            <AvatarImage
              src={user?.image || "https://github.com/shadcn.png"}
              alt="@shadcn"
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </button>
      </SheetTrigger>
      <SheetContent className="overflow-hidden flex flex-col justify-between">
        <div className="absolute w-40 h-full bg-gradient-to-br from-blue-50 to-indigo-100 -z-10 right-0 top-0 skew-x-12"></div>
        <div className="absolute w-2 h-full bg-gradient-to-br p-5 from-blue-50 to-indigo-100 -z-10 left-44 top-0 skew-x-12"></div>
        <SheetHeader>
          <SheetTitle></SheetTitle>
          <SheetDescription></SheetDescription>
          <Settings />
        </SheetHeader>
        <SheetFooter className="flex flex-col gap-2 ">
          <UpdateProfileModal>
            <Button
              variant="default"
              className=" flex w-full text-start items-center justify-start gap-2 py-5"
            >
              <User /> Update Profile
            </Button>
          </UpdateProfileModal>
          <SheetClose asChild>
            <SignOutBtn />
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
