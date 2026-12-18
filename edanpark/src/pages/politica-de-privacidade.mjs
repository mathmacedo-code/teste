import { site } from "../data/site.mjs";
import { esc } from "../lib/ui.mjs";
import { pageHero } from "../lib/sections.mjs";

// CONFIRMAR: texto-base para o cliente revisar (idealmente com apoio jurídico). Falta razão social e CNPJ.
const mail = site.contact.email;

export default {
  path: "/politica-de-privacidade/",
  nav: "privacidade",
  title: "Política de privacidade",
  description: "Como o site do Edan Park trata os seus dados pessoais e cookies.",
  body: () => `
${pageHero({ eyebrow: "Privacidade", title: "Política de privacidade.", lead: "O que acontece com os seus dados quando você usa este site." })}
<section class="sec" style="padding-top:clamp(40px,5vw,72px)">
  <div class="wrap prose legal">
    <h2>Formulário de contato</h2>
    <p>O formulário pede nome, empresa, e-mail, WhatsApp, segmento, área desejada e uma mensagem opcional. Ao enviar, o site abre o WhatsApp com o texto pronto para você mandar. Usamos essas informações para responder ao seu contato sobre o ${esc(site.name)}.</p>
    <h2>Cookies e medição</h2>
    <p>Ferramentas do Google (Tag Manager e Google Ads) e da Meta (Pixel) só são carregadas se você clicar em “Aceitar”. Elas medem visitas e o resultado de anúncios e seguem as políticas dessas empresas. Você pode mudar a escolha no link “Cookies”, no rodapé.</p>
    <h2>Mapa</h2>
    <p>O mapa do OpenStreetMap só é carregado quando você pede para vê-lo. Nesse momento, o serviço recebe dados técnicos da sua conexão.</p>
    <h2>Seus direitos</h2>
    <p>Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus dados e retirar o consentimento.${mail ? ` Escreva para <a href="mailto:${esc(mail)}">${esc(mail)}</a>.` : ""}</p>
  </div>
</section>`,
};
