"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { authService } from "@/services/auth.service";
import { toast } from "sonner";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

// Schema Validasi
const registerSchema = z
  .object({
    username: z.string().min(1, "Username wajib diisi."),
    password: z.string().min(6, "Password minimal 6 karakter."),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password tidak cocok.",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

// Komponen Branding (Bisa dipisah jadi komponen sendiri nanti)
function BrandingSection({ insideCard = false }: { insideCard?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center text-center ${
        insideCard
          ? "bg-[#0f2540] text-white rounded-t-xl p-6"
          : "bg-[#0f2540] text-white h-full justify-center px-6"
      }`}
    >
      <Image
        src="/img/smkn1katapang.webp"
        alt="Logo"
        width={120}
        height={120}
        className="mb-4"
      />
      <h1 className="text-2xl font-bold">SMKN 1 KATAPANG</h1>
      <p className="text-sm opacity-80 mb-8">SMK bisa, SMK hebat</p>
      <div className="bg-white/20 px-6 py-2 rounded-lg font-bold tracking-wider">
        SISTEM AKSES LAB
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", password: "", confirmPassword: "" },
  });

  const { handleSubmit, formState: { isSubmitting } } = form;

  const onRegister = async (values: RegisterValues) => {
    try {
      const res = await authService.register({
        username: values.username,
        password: values.password,
      });

      if (res.success) {
        toast.success("Registrasi berhasil. Silakan login.");
        router.push("/");
      } else {
        toast.error(res.message || "Gagal registrasi.");
      }
    } catch (error: any) {
      toast.error("Terjadi kesalahan sistem.");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Kiri: Branding */}
      <div className="hidden md:flex w-1/2 items-center justify-center bg-[#0f2540]">
        <BrandingSection />
      </div>

      {/* Kanan: Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-slate-50 px-4 py-8">
        <Card className="w-full max-w-md shadow-md">
          <div className="md:hidden">
            <BrandingSection insideCard />
          </div>
          
          <CardHeader>
            <CardTitle className="text-2xl">Daftar Akun</CardTitle>
            <CardDescription>Buat akun baru sebagai Siswa.</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={handleSubmit(onRegister)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input placeholder="Username..." {...field} />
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
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPass ? "text" : "password"}
                            placeholder="Password..."
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass(!showPass)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          >
                            {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Konfirmasi Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showConfirm ? "text" : "password"}
                            placeholder="Ulangi Password..."
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          >
                            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? <Spinner className="mr-2" /> : "DAFTAR"}
                </Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="justify-center border-t pt-6">
            <p className="text-sm text-muted-foreground">
              Sudah punya akun?{" "}
              <Link href="/" className="text-primary font-semibold hover:underline">
                Login disini
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}