"use client";

import { updateSettings } from "@/actions/update-setting";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useCurrentUser } from "@/hooks/use-current-user";
import { settingsSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserRole } from "@prisma/client";
import { useSession } from "next-auth/react";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export function UpdateProfileModal({
  children,
}: {
  children: React.ReactNode;
}) {
  const { update } = useSession();
  const user = useCurrentUser();
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: user?.name || undefined,
      email: user?.email || undefined,
      password: undefined,
      newPassword: undefined,
      role: user?.role || UserRole.USER,
      isTwoFactorEnabled: user?.isTwoFactorEnabled || undefined,
    },
  });

  const handleSubmit = (data: z.infer<typeof settingsSchema>) => {
    startTransition(async () => {
      try {
        const response = await updateSettings(data);
        update();
        if (response?.success) toast.success(response.success);
        else if (response?.error) toast.error(response.error);
      } catch {
        toast.error("Something went wrong");
      }
    });
  };

  return (
    <Dialog>
      {/* Trigger lives INSIDE the Dialog context */}
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>

        <Card className="w-full shadow-none  border-none">
          <CardHeader className="text-xl p-0  font-semibold text-center"></CardHeader>

          <CardContent className="py-0 px-0">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="space-y-6"
              >
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel
                        className="text-[14px] font-semibold"
                        htmlFor="name"
                      >
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="name"
                          disabled={isPending}
                          {...field}
                          placeholder="John Doe"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email & Passwords */}
                {!user?.isOauth && (
                  <>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel
                            className="text-[14px] font-semibold"
                            htmlFor="email"
                          >
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              id="email"
                              disabled={isPending}
                              {...field}
                              placeholder="your_email@example.com"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel
                            className="text-[14px] font-semibold"
                            htmlFor="password"
                          >
                            Password
                          </FormLabel>
                          <FormControl>
                            <Input
                              id="password"
                              disabled={isPending}
                              {...field}
                              type="password"
                              placeholder="******"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="newPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel
                            className="text-[14px] font-semibold"
                            htmlFor="newPassword"
                          >
                            New Password
                          </FormLabel>
                          <FormControl>
                            <Input
                              id="newPassword"
                              disabled={isPending}
                              {...field}
                              type="password"
                              placeholder="******"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="isTwoFactorEnabled"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel
                            className="text-[14px] font-semibold"
                            htmlFor="isTwoFactorEnabled"
                          >
                            2FA
                          </FormLabel>
                          <FormDescription>Enable 2FA</FormDescription>
                          <FormControl>
                            <Switch
                              id="isTwoFactorEnabled"
                              disabled={isPending}
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </>
                )}

                {/* Role */}
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[14px] font-semibold">
                        Role
                      </FormLabel>
                      <FormControl>
                        <Select
                          disabled={isPending}
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={UserRole.ADMIN}>
                              Admin
                            </SelectItem>
                            <SelectItem value={UserRole.USER}>User</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Submit */}
                <Button disabled={isPending} type="submit" className="w-full">
                  {isPending ? "Updating..." : "Update Setting"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <DialogFooter>
          <DialogClose asChild>
            <Button className="w-full mx-6" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
