'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  zip: z.string().min(4),
  address: z.string().min(5),
  apt: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(8)
})

type FormData = z.infer<typeof schema>

export default function Page() {
  return (
    <section className="container py-10">
      <h1 className="text-2xl font-bold">Agendar Atendimento</h1>
      <Form />
    </section>
  )
}

function Form() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const onSubmit = async (data: FormData) => { await new Promise(r => setTimeout(r, 600)); alert('Solicitação enviada') }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
      <div>
        <label className="block text-sm">Nome*</label>
        <input {...register('firstName')} className="mt-1 w-full rounded border p-2" />
        {errors.firstName && <span className="text-sm text-red-600">Informe o nome</span>}
      </div>
      <div>
        <label className="block text-sm">Sobrenome*</label>
        <input {...register('lastName')} className="mt-1 w-full rounded border p-2" />
        {errors.lastName && <span className="text-sm text-red-600">Informe o sobrenome</span>}
      </div>
      <div>
        <label className="block text-sm">CEP*</label>
        <input {...register('zip')} className="mt-1 w-full rounded border p-2" />
        {errors.zip && <span className="text-sm text-red-600">Informe o CEP</span>}
      </div>
      <div>
        <label className="block text-sm">Endereço*</label>
        <input {...register('address')} className="mt-1 w-full rounded border p-2" />
        {errors.address && <span className="text-sm text-red-600">Informe o endereço</span>}
      </div>
      <div>
        <label className="block text-sm">Complemento</label>
        <input {...register('apt')} className="mt-1 w-full rounded border p-2" />
      </div>
      <div>
        <label className="block text-sm">Email*</label>
        <input {...register('email')} className="mt-1 w-full rounded border p-2" />
        {errors.email && <span className="text-sm text-red-600">Email inválido</span>}
      </div>
      <div>
        <label className="block text-sm">Telefone*</label>
        <input {...register('phone')} className="mt-1 w-full rounded border p-2" />
        {errors.phone && <span className="text-sm text-red-600">Informe o telefone</span>}
      </div>
      <div className="sm:col-span-2">
        <button disabled={isSubmitting} className="rounded bg-blue-600 px-4 py-2 text-white">Continuar</button>
      </div>
    </form>
  )
}