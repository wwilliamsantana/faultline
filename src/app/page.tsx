"use client";

import { LanguageSwitch, useLanguage } from "../i18n/language";
import { incidents } from "../i18n/incidents";
import Link from "next/link";
import incident from "../content/challenges/bug-001.json";
import "./home.css";

export default function Home() {
  const { pt, t } = useLanguage();
  return (
    <main className="home">
      <header>
        <strong><span aria-hidden="true">ϟ</span> Faultline</strong>
        <Link href="/challenges">{t("Incident queue ↗", "Catálogo de incidentes ↗")}</Link>
        <LanguageSwitch />
      </header>
      <div className="hero">
        <section>
          <p className="label">{t("JAVASCRIPT  /  DEBUGGING LAB", "JAVASCRIPT  /  LABORATÓRIO DE DEPURAÇÃO")}</p>
          <h1>{t("Stop solving puzzles.", "Chega de quebra-cabeças.")}<br /><em>{t("Start fixing real bugs.", "Corrija bugs reais.")}</em></h1>
          <p>{t("Read the ticket, trace the logs and patch the code. Prove your fix with regression tests, right in your browser.", "Leia o chamado, investigue os logs e corrija o código. Valide sua solução com testes de regressão direto no navegador.")}</p>
          <Link className="action primary" href={"/challenges/" + incident.slug}>{t("Open incident →", "Abrir incidente →")}</Link>
          <small>{t("No account required", "Sem cadastro")}</small>
        </section>
        <aside className="panel">
          <div><span className="label">{incident.id}</span><span>{t("High severity", "Gravidade alta")}</span></div>
          <h2>{pt ? incidents[incident.id].title : incident.title}</h2>
          <p>{incident.company} · {t("Checkout service", "Serviço de checkout")}</p>
          <dl>
            <dt>{t("Order #815", "Pedido #815")}</dt><dd>{t("$150.00", "US$ 150,00")}</dd>
            <dt>{t("Promotion", "Promoção")}</dt><dd>{t("10% off", "10% de desconto")}</dd>
            <dt>{t("Expected total", "Total esperado")}</dt><dd>{t("$135.00", "US$ 135,00")}</dd>
            <dt>{t("Charged", "Valor cobrado")}</dt><dd>{t("$149.90", "US$ 149,90")}</dd>
          </dl>
          <p>{t("Why did the customer save only ten cents?", "Por que o cliente economizou só dez centavos?")}</p>
        </aside>
      </div>
      <footer>{t("Every bug has a root cause.", "Todo bug tem uma causa raiz.")}</footer>
    </main>
  );
}
