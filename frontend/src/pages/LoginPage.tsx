import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { AuthShell } from '@/components/auth/AuthShell'
import { useLogin } from '@/hooks/useAuthMutations'

const DEMO_EMAIL = 'demo@projecthub.dev'
const DEMO_PASSWORD = 'Demo123!'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginPage() {
  const loginMutation = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data)
  }

  return (
    <AuthShell>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Welcome back
        </h2>
        <p className="mt-1.5 text-sm text-slate-500">
          Sign in to your workspace to keep things moving.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <Input
            id="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            spellCheck={false}
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            id="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button
            type="submit"
            size="lg"
            className="w-full"
            isLoading={loginMutation.isPending}
          >
            Sign In
            {!loginMutation.isPending && (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Demo workspace
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            {DEMO_EMAIL} · {DEMO_PASSWORD}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3 w-full"
            onClick={() =>
              loginMutation.mutate({
                email: DEMO_EMAIL,
                password: DEMO_PASSWORD,
              })
            }
            isLoading={loginMutation.isPending}
          >
            Explore the Demo
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          New here?{' '}
          <Link
            to="/register"
            className="font-medium text-blue-700 underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
