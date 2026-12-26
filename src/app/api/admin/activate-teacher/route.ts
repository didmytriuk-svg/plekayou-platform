import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function generatePassword(length = 10) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  let pwd = ''
  for (let i = 0; i < length; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return pwd
}

export async function POST(req: Request) {
  try {
    const { id, email, full_name } = await req.json()

    if (!id || !email) {
      return NextResponse.json(
        { error: 'Не вистачає id або email викладача' },
        { status: 400 }
      )
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    )

    const generatedPassword = generatePassword(10)

    // 1. Створюємо користувача в Supabase Auth (вже підтвердженого)
    const { data: created, error: createError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password: generatedPassword,
        email_confirm: true,
        user_metadata: {
          full_name: full_name || '',
          role: 'volunteer',
        },
      })

    let alreadyExists = false
    if (createError) {
      if (
        createError.message.toLowerCase().includes('already') ||
        createError.message.toLowerCase().includes('registered')
      ) {
        alreadyExists = true
      } else {
        return NextResponse.json({ error: createError.message }, { status: 400 })
      }
    }

    // 2. Оновлюємо статус на active_cabinet і зберігаємо пароль у таблицю
    const updateData: Record<string, any> = {
      status: 'active_cabinet',
    }
    if (!alreadyExists) {
      updateData.generated_password = generatedPassword
    }

    const { error: updateError } = await supabaseAdmin
      .from('volunteer_applications')
      .update(updateData)
      .eq('id', id)

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      alreadyExists,
      email,
      password: alreadyExists ? null : generatedPassword,
      userId: created?.user?.id || null,
    })
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Помилка сервера' },
      { status: 500 }
    )
  }
}