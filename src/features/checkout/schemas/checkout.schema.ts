import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên"),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => /^(|(0|\+84)\d{9})$/.test(value.replace(/\s/g, "")),
      "Số điện thoại không hợp lệ",
    ),
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email")
    .pipe(z.email("Email không hợp lệ")),
  method: z.enum(["momo", "vnpay", "card", "vietqr"]),
  agreed: z.boolean().refine((value) => value, "Vui lòng đồng ý với điều khoản để tiếp tục"),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
