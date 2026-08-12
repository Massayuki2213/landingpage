import { NextResponse } from "next/server";

// Garante que a rota rode no servidor a cada requisição (não é estática).
export const dynamic = "force-dynamic";

type Lead = {
  name?: string;
  email?: string;
  project?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Lead;
  try {
    data = (await req.json()) as Lead;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requisição inválida." },
      { status: 400 },
    );
  }

  const name = data.name?.trim();
  const email = data.email?.trim();
  const message = data.message?.trim();
  const project = data.project?.trim() || "Conversa geral";

  // Validação
  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Preencha nome, e-mail e mensagem." },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "E-mail inválido." },
      { status: 400 },
    );
  }
  if (message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: "Mensagem muito longa." },
      { status: 400 },
    );
  }

  const lead = {
    name,
    email,
    project,
    message,
    receivedAt: new Date().toISOString(),
  };

  // -----------------------------------------------------------
  //  PARA ONDE VAI O LEAD
  //  Defina a variável de ambiente CONTACT_WEBHOOK_URL para
  //  encaminhar automaticamente (ex.: webhook do Discord, Slack,
  //  Zapier, n8n, ou um endpoint próprio). Sem ela, o lead é
  //  apenas registrado no log do container — útil em dev.
  //
  //  Para enviar por e-mail, troque este bloco por uma chamada
  //  ao seu provedor (Resend, SendGrid, SMTP, etc.).
  // -----------------------------------------------------------
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  try {
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `📥 Novo lead — *${project}*\n**${name}** (${email})\n${message}`,
          lead,
        }),
      });
    } else {
      console.log("[contato] novo lead:", lead);
    }
  } catch (err) {
    console.error("[contato] falha ao encaminhar lead:", err);
    return NextResponse.json(
      { ok: false, error: "Não foi possível enviar agora. Tente novamente." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
