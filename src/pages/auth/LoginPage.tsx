import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, type LoginFormData } from "@/validations/auth.validation"
import { useLoginMutation } from "@/services/api/authApi"
import { useAppDispatch } from "@/app/store/hooks"
import { setCredentials } from "@/features/auth/authSlice"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export const LoginPage = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [login, { data, isLoading, isSuccess, isError, error }] =
    useLoginMutation()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) })

  const onSubmit = (data: LoginFormData) => {
    login(data)
  }

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        setCredentials({
          user: data?.data?.admin,
          accessToken: data?.data?.accessToken,
        })
      )
      toast.success("Login successful")
      navigate("/dashboard")
    } else if (isError) {
      toast.error((error as any)?.data?.message || "Login failed")
    }
  }, [data, isSuccess, isError, error])

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Welcome Back</CardTitle>

        <CardDescription>Login to your portfolio dashboard</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Email</Label>

            <Input
              placeholder="
                    Enter email
                    "
              {...register("email")}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label>Password</Label>

            <Input
              type="password"
              placeholder="
                    Enter password
                    "
              {...register("password")}
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
