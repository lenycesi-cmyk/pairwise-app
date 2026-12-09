import { useState, useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { useExchangeRates } from "../hooks/useExchangeRates";
import { useDebtCalculation } from "../hooks/useDebtCalculation";
import { useTranslation } from "../hooks/useTranslation";
import { getMemberKey } from "../utils/members";
import CurrencyPillPicker from "../components/CurrencyPillPicker";

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

export default function DebtScreen({ onEditTransaction }) {
  const t = useTranslation();
  const {
    transactions, members, defaultCurrency, dashboardDisplayCurrency,
    debtSettlements, debtTransfers, addDebtTransfer, removeDebtTransfer,
    addDebtSettlementEntry, language,
    currencyMode, lastUsedCurrency, enabledCurrencies, updateEnabledCurrencies,
  } = useFinance();
  const locale = language === "en" ? "en-US" : "fr-FR";

  // Devise d'affichage locale à cet écran (initialisée sur celle du Dashboard
  // pour rester cohérent avec le widget d'accueil).
  const [displayCurrency, setDisplayCurrency] = useState(dashboardDisplayCurrency || defaultCurrency);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const { convert, loading } = useExchangeRates(displayCurrency);

  const now = new Date();
  const [filterMode, setFilterMode] = useState("total"); // "total" | "month" | "range"
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [rangeStart, setRangeStart] = useState(isoDate(new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())));
  const [rangeEnd, setRangeEnd] = useState(isoDate(now));

  let startDate = null;
  let endDate = null;
  if (filterMode === "month") {
    startDate = new Date(viewYear, viewMonth, 1).toISOString();
    endDate = new Date(viewYear, viewMonth + 1, 0, 23, 59, 59).toISOString();
  } else if (filterMode === "range") {
    startDate = rangeStart ? new Date(rangeStart).toISOString() : null;
    endDate = rangeEnd ? new Date(`${rangeEnd}T23:59:59`).toISOString() : null;
  }

  const debt = useDebtCalculation(transactions, members, displayCurrency, convert, {
    startDate,
    endDate,
    settlements: debtSettlements,
    transfers: debtTransfers,
  });

  const [showTransferSheet, setShowTransferSheet] = useState(false);
  const [showSettlements, setShowSettlements] = useState(false);

  // Historique COMPLET des règlements, hors de toute fenêtre temporelle : il
  // répond à « qu'a-t-on déjà soldé ? », pas à « que s'est-il passé ce mois-ci ».
  const pastSettlements = useMemo(
    () => debtTransfers
      .filter((x) => x.settlement)
      .sort((x, y) => new Date(y.date) - new Date(x.date)),
    [debtTransfers]
  );

  function nameOfKey(key) {
    const m = members.find((x) => getMemberKey(x) === key);
    return m?.name || "?";
  }

  function changeMonth(delta) {
    let m = viewMonth + delta;
    let y = viewYear;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setViewMonth(m);
    setViewYear(y);
  }

  // Mois COURT, comme le sélecteur de période : ce libellé est encadré par les
  // flèches ‹ ›, et sa largeur variable les faisait glisser d'un mois à l'autre.
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(locale, { month: "short", year: "numeric" });

  // Libellé de la période réglée, recopié DANS l'écriture. La période n'est pas
  // reconstituable après coup (les bornes vivent dans l'état de l'écran, pas
  // dans la donnée), et c'est elle qui rend l'historique lisible : « Juin 2026 »
  // plutôt qu'une date de règlement seule.
  function periodLabelFor() {
    if (filterMode === "month") {
      return new Date(viewYear, viewMonth, 1).toLocaleDateString(locale, { month: "long", year: "numeric" });
    }
    if (filterMode === "range") {
      const fmt = (d) => new Date(d).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
      return `${fmt(rangeStart)} – ${fmt(rangeEnd)}`;
    }
    return t("debt_filter_total");
  }

  // Date de l'écriture. Elle DOIT tomber dans la période affichée, sinon elle
  // sort de la fenêtre que le calcul applique et le mois réglé continuerait
  // d'afficher son solde — le bouton paraîtrait sans effet. On prend donc la fin
  // de la période, sauf si elle est dans le futur (période en cours), auquel cas
  // aujourd'hui : dater en avant ferait apparaître un règlement pas encore fait.
  function settlementDateISO() {
    const today = new Date();
    if (!endDate) return today.toISOString();
    const end = new Date(endDate);
    return end < today ? end.toISOString() : today.toISOString();
  }

  async function handleMarkAsPaid() {
    const label = periodLabelFor();
    const message = filterMode === "total"
      ? t("debt_mark_paid_confirm")
      : t("debt_mark_paid_period_confirm").replace("{period}", label);
    if (!confirm(message)) return;

    // Le débiteur envoie au créancier : `net > 0` signifie que `a` a avancé pour
    // `b`, donc c'est `b` qui doit (voir owesFromName dans useDebtCalculation).
    const aKey = getMemberKey(debt.a);
    const bKey = getMemberKey(debt.b);
    const fromKey = debt.net > 0 ? bKey : aKey;
    const toKey = debt.net > 0 ? aKey : bKey;

    await addDebtSettlementEntry({
      date: settlementDateISO(),
      amount: debt.owesAmount,
      currency: displayCurrency,
      fromKey,
      toKey,
      periodLabel: label,
    });
  }

  if (loading) {
    return (
      <div style={{ padding: "2rem 1.5rem" }}>
        <div className="skeleton" style={{ height: 180, marginBottom: 16 }} />
      </div>
    );
  }

  if (!debt) {
    return (
      <div style={{ padding: "2rem 1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "var(--ink-3)" }}>
          {t("debt_invite_partner")}
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "1.25rem 1.25rem 6rem", maxWidth: 640, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginBottom: 12 }}>
        <button
          onClick={() => setShowCurrencyPicker(!showCurrencyPicker)}
          style={{
            height: 30, padding: "0 10px", borderRadius: "var(--radius-md)",
            border: "0.5px solid var(--rule)", background: "var(--bg-card)",
            fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 4,
          }}
        >
          {displayCurrency} <i className="ti ti-chevron-down" style={{ fontSize: 11 }} aria-hidden="true" />
        </button>
      </div>

      {/* Même sélecteur que « Ajouter une transaction » : la liste blanche du
          couple, et le panneau « Gérer » qui va avec. Ce bloc listait les 7
          devises par défaut EN DUR, si bien qu'une devise ajoutée par le couple
          n'apparaissait jamais ici — et qu'une devise retirée y restait. */}
      {showCurrencyPicker && (
        <div style={{ marginBottom: 12 }}>
          <CurrencyPillPicker
            currency={displayCurrency}
            onSelect={(code) => { setDisplayCurrency(code); setShowCurrencyPicker(false); }}
            defaultCurrency={defaultCurrency}
            enabledCurrencies={enabledCurrencies}
            updateEnabledCurrencies={updateEnabledCurrencies}
            t={t}
          />
        </div>
      )}

      {/* Filtre de période */}
      <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
        {[
          { key: "total", label: t("debt_filter_total") },
          { key: "month", label: t("debt_filter_month") },
          { key: "range", label: t("debt_filter_range") },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilterMode(f.key)}
            style={{
              flex: 1,
              padding: 8,
              borderRadius: "var(--radius-md)",
              border: filterMode === f.key ? "0.5px solid var(--sky)" : "0.5px solid var(--rule)",
              background: filterMode === f.key ? "var(--sky-light)" : "var(--bg-card)",
              color: filterMode === f.key ? "var(--sky)" : "var(--ink)",
              fontSize: 13,
              fontWeight: filterMode === f.key ? 500 : 400,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filterMode === "month" && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
          <button onClick={() => changeMonth(-1)} aria-label={t("debt_filter_month")} style={navBtnStyle}>
            <i className="ti ti-chevron-left" style={{ fontSize: 16 }} aria-hidden="true" />
          </button>
          <p style={{ fontSize: 14, fontWeight: 500, textTransform: "capitalize", minWidth: 78, textAlign: "center" }}>{monthLabel}</p>
          <button onClick={() => changeMonth(1)} aria-label={t("debt_filter_month")} style={navBtnStyle}>
            <i className="ti ti-chevron-right" style={{ fontSize: 16 }} aria-hidden="true" />
          </button>
        </div>
      )}

      {filterMode === "range" && (
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input
            type="date"
            value={rangeStart}
            onChange={(e) => setRangeStart(e.target.value)}
            style={rangeInputStyle}
          />
          <input
            type="date"
            value={rangeEnd}
            onChange={(e) => setRangeEnd(e.target.value)}
            style={rangeInputStyle}
          />
        </div>
      )}

      <div
        className="pw-card"
        data-accent="pink"
        style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-lg)",
          border: "0.5px solid var(--rule)",
          padding: "1.5rem 1.25rem",
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <Avatar name={debt.a.name} color="sky" offset />
          <Avatar name={debt.b.name} color="blush" />
        </div>
        {debt.owesAmount === 0 ? (
          <p style={{ fontSize: 13, color: "var(--ink-2)" }}>{t("debt_nothing")}</p>
        ) : (
          <p style={{ fontSize: 13, color: "var(--ink-2)" }}>
            {t("debt_owes").replace("{from}", debt.owesFromName).replace("{to}", debt.owesToName)}
          </p>
        )}
        <p style={{ fontSize: 32, fontWeight: 500, color: "var(--sky)", marginTop: 4 }}>
          {Math.round(debt.owesAmount).toLocaleString(locale)} {displayCurrency}
        </p>
        {filterMode === "total" && debt.latestSettlement && (
          <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 8 }}>
            {t("debt_since_settlement").replace("{date}", new Date(debt.latestSettlement.date).toLocaleDateString(locale))}
          </p>
        )}
        {/* Le règlement vaut désormais pour TOUTE vue : une écriture datée dans
            la période n'affecte que cette période, là où l'ancienne date-butoir
            ne savait parler que du Total. */}
        {debt.owesAmount > 0 && (
          <button
            onClick={handleMarkAsPaid}
            style={{
              marginTop: 14,
              width: "100%",
              padding: "10px 0",
              borderRadius: "var(--radius-md)",
              border: "none",
              background: "var(--sage)",
              color: "#fff",
              fontSize: 13,
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <i className="ti ti-check" style={{ fontSize: 14 }} aria-hidden="true" />
            {t("debt_mark_paid")}
          </button>
        )}
        {/* Le virement porte sa propre date, saisissable : il a donc sa place
            dans toutes les vues, au même titre que le règlement. */}
        <button
          onClick={() => setShowTransferSheet(true)}
          style={{
              marginTop: 8,
              width: "100%",
              padding: "10px 0",
              borderRadius: "var(--radius-md)",
              border: "1px dashed var(--rule)",
              background: "transparent",
              color: "var(--ink-2)",
              fontSize: 12.5,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
          <i className="ti ti-arrows-exchange" style={{ fontSize: 14 }} aria-hidden="true" />
          {t("debt_add_transfer")}
        </button>
      </div>

      <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>
        {t("debt_shared_detail")}
      </p>
      <div
        style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-lg)",
          border: "0.5px solid var(--rule)",
          overflow: "hidden",
        }}
      >
        {debt.activity.length === 0 ? (
          <p style={{ fontSize: 13, color: "var(--ink-3)", textAlign: "center", padding: "1.5rem 0" }}>
            {t("debt_no_shared")}
          </p>
        ) : (
          debt.activity.map((item, i) => (
            <ActivityRow
              key={item.id}
              item={item}
              last={i === debt.activity.length - 1}
              t={t}
              locale={locale}
              // Règlement et virement sont tous deux des écritures manuelles,
              // donc tous deux annulables — une dépense, elle, se corrige dans
              // la transaction elle-même.
              onDelete={item.kind === "transfer" || item.kind === "settlement" ? () => {
                const msg = item.kind === "settlement"
                  ? t("debt_settlement_delete_confirm")
                  : t("debt_transfer_delete_confirm");
                if (confirm(msg)) removeDebtTransfer(item.id);
              } : null}
              // Seules les lignes ADOSSÉES À UNE TRANSACTION s'ouvrent :
              // dépenses partagées et remboursements. Un virement ou un
              // règlement est une écriture manuelle du document couple, il n'y
              // a rien derrière lui à montrer — d'où sa corbeille, et pas de
              // chevron.
              //
              // On relit la transaction dans le CONTEXTE plutôt que de passer
              // `item` : l'élément d'activité est une copie de la transaction
              // enrichie de champs de calcul (part, noms, nature), qui n'ont
              // rien à faire dans un formulaire d'édition.
              onOpen={
                onEditTransaction && (item.kind === "expense" || item.kind === "refund")
                  ? () => {
                      const tx = transactions.find((x) => x.id === item.id);
                      if (tx) onEditTransaction(tx);
                    }
                  : null
              }
            />
          ))
        )}
      </div>

      {/* Règlements passés — section repliée EN BAS, comme les budgets et
          objectifs archivés. Elle lit `debtTransfers` directement et NON
          `debt.activity`, qui est filtré par la période affichée : un historique
          qui ne montrerait que les règlements du mois courant ne serait pas un
          historique. */}
      {pastSettlements.length > 0 && (
        <div
          style={{
            marginTop: 14,
            background: "var(--bg-card)",
            borderRadius: "var(--radius-lg)",
            border: "0.5px solid var(--rule)",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setShowSettlements((v) => !v)}
            aria-expanded={showSettlements}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "13px 16px", background: "transparent", border: "none",
              fontSize: 13, fontWeight: 600, color: "var(--ink)", textAlign: "left",
            }}
          >
            <i
              className={`ti ti-chevron-${showSettlements ? "up" : "down"}`}
              style={{ fontSize: 14, color: "var(--ink-2)" }}
              aria-hidden="true"
            />
            {t("debt_past_settlements")}
            <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "var(--ink-3)" }}>
              {pastSettlements.length}
            </span>
          </button>
          {showSettlements && pastSettlements.map((s) => (
            <div
              key={s.id}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "13px 16px", borderTop: "0.5px solid var(--rule)",
              }}
            >
              <span
                style={{
                  width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "var(--sage-light)", color: "var(--sage)", fontSize: 14,
                }}
              >
                <i className="ti ti-check" aria-hidden="true" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {s.periodLabel || new Date(s.date).toLocaleDateString(locale)}
                </p>
                <p style={{ fontSize: 11.5, color: "var(--ink-3)", margin: "2px 0 0" }}>
                  {t("debt_transfer_row_meta")
                    .replace("{from}", nameOfKey(s.fromKey))
                    .replace("{to}", nameOfKey(s.toKey))}
                  {" · "}
                  {new Date(s.date).toLocaleDateString(locale)}
                </p>
              </div>
              {/* Montant affiché DANS SA DEVISE d'origine, jamais reconverti :
                  un règlement est un fait passé, le retraduire au taux du jour
                  en ferait un chiffre qui bouge tout seul. */}
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--sage)", flexShrink: 0 }}>
                {Math.round(s.amount).toLocaleString(locale)} {s.currency}
              </span>
              <button
                onClick={() => { if (confirm(t("debt_settlement_delete_confirm"))) removeDebtTransfer(s.id); }}
                aria-label={t("debt_settlement_delete_confirm")}
                style={{
                  background: "none", border: "none", color: "var(--ink-3)",
                  fontSize: 14, flexShrink: 0, padding: 0,
                }}
              >
                <i className="ti ti-trash" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}

      {showTransferSheet && (
        <TransferSheet
          a={debt.a}
          b={debt.b}
          // Même logique par défaut qu'"Ajouter une transaction" : la devise du
          // dernier mouvement saisi si le couple a choisi ce mode, sinon la
          // devise par défaut du couple — pas la devise d'AFFICHAGE de cet
          // écran (qui ne sert qu'à convertir le solde à la lecture).
          initialCurrency={currencyMode === "last" ? lastUsedCurrency : defaultCurrency}
          defaultCurrency={defaultCurrency}
          enabledCurrencies={enabledCurrencies}
          updateEnabledCurrencies={updateEnabledCurrencies}
          t={t}
          onClose={() => setShowTransferSheet(false)}
          onSave={async (entry) => {
            await addDebtTransfer(entry);
            setShowTransferSheet(false);
          }}
        />
      )}
    </div>
  );
}

// Une ligne du détail combiné : dépense partagée (comme avant), virement, ou
// règlement (fond teinté distinct, puce d'icône, "De X à Y" au lieu de "Payé par X").
//
// Un règlement partage TOUTE la mise en page du virement — c'en est un, qui
// solde le compte — et n'en diffère que par sa couleur, son icône et son
// libellé. D'où un seul bloc paramétré : deux blocs jumeaux auraient divergé à
// la première retouche.
function ActivityRow({ item, last, t, locale, onDelete, onOpen }) {
  // Le chevron EST l'affordance : la liste est hétérogène (deux natures de
  // lignes n'ont aucune transaction derrière elles), donc sans marque visible
  // l'écran répondrait à certains appuis et pas aux autres — ce qui se lit
  // comme une panne plutôt que comme une règle. Il se range dans la MÊME
  // colonne que la corbeille des virements, pour n'avoir qu'un seul bord
  // d'actions.
  const openChevron = onOpen ? (
    <i
      className="ti ti-chevron-right"
      aria-hidden="true"
      style={{ fontSize: 16, color: "var(--ink-4)", flexShrink: 0 }}
    />
  ) : null;
  const openProps = onOpen ? { onClick: onOpen, style: { cursor: "pointer" } } : null;

  // Un REMBOURSEMENT partage la mise en page du virement : c'est un mouvement
  // d'argent entre les deux membres, pas une dépense partagée. Il en diffère
  // par son signe — il DÉFAIT une part au lieu de l'ajouter — d'où le « − »
  // devant le montant, seul endroit de l'écran où il apparaît.
  if (item.kind === "transfer" || item.kind === "settlement" || item.kind === "refund") {
    const settled = item.kind === "settlement";
    const refund = item.kind === "refund";
    const hue = settled ? "var(--sage)" : refund ? "var(--good)" : "var(--lavi)";
    const hueLight = settled ? "var(--sage-light)" : refund ? "var(--mint-light)" : "var(--lavi-light)";
    const label = settled
      ? (item.periodLabel
          ? t("debt_settlement_row_label").replace("{period}", item.periodLabel)
          : t("debt_mark_paid"))
      : refund
        ? (item.description || t("debt_refund_row_label"))
        : (item.note || t("debt_transfer_row_label"));
    return (
      <div
        onClick={openProps?.onClick}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 14px",
          borderBottom: last ? "none" : "0.5px solid var(--rule)",
          background: `color-mix(in srgb, ${hueLight} 55%, transparent)`,
          ...openProps?.style,
        }}
      >
        <span
          style={{
            width: 26, height: 26, borderRadius: 8, flexShrink: 0,
            background: hueLight, color: hue,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
          }}
        >
          <i className={settled ? "ti ti-check" : refund ? "ti ti-receipt-refund" : "ti ti-arrows-exchange"} aria-hidden="true" />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: hue }}>
            {label}
          </p>
          <p style={{ fontSize: 11, color: "var(--ink-3)" }}>
            {t(refund ? "debt_refund_row_meta" : "debt_transfer_row_meta")
              .replace("{from}", item.paidByName)
              .replace("{to}", item.forName)}
          </p>
        </div>
        <p style={{ fontSize: 13, fontWeight: 500, color: refund ? "var(--good)" : "var(--sky)" }}>
          {refund ? "−" : "+"}{Math.round(item.share).toLocaleString(locale)}
        </p>
        {openChevron}
        {onDelete && (
          <button
            // La corbeille ne doit jamais ouvrir la ligne au passage. Aucune
            // ligne ne porte aujourd'hui les deux (une écriture manuelle n'a
            // pas de transaction derrière elle), mais la garde coûte un mot et
            // survit au jour où ce ne sera plus vrai.
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            aria-label={t("debt_transfer_delete_confirm")}
            style={{ background: "none", border: "none", color: "var(--ink-3)", fontSize: 14, padding: 4, flexShrink: 0 }}
          >
            <i className="ti ti-trash" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  }
  return (
    <div
      onClick={openProps?.onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 14px",
        borderBottom: last ? "none" : "0.5px solid var(--rule)",
        ...openProps?.style,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 13 }}>{item.description}</p>
        <p style={{ fontSize: 11, color: "var(--ink-3)" }}>
          {t("debt_paid_by").replace("{name}", item.paidByName)} · {item.label ?? t("debt_for").replace("{name}", item.forName)}
        </p>
      </div>
      <p style={{ fontSize: 13, fontWeight: 500, color: "var(--sky)" }}>
        +{Math.round(item.share).toLocaleString(locale)}
      </p>
      {openChevron}
    </div>
  );
}

// Feuille "Ajouter un virement" : montant + devise, direction (qui a envoyé
// à qui, deux cartes tap plutôt qu'un menu), date, note libre facultative.
function TransferSheet({ a, b, initialCurrency, defaultCurrency, enabledCurrencies, updateEnabledCurrencies, t, onClose, onSave }) {
  const aKey = getMemberKey(a);
  const bKey = getMemberKey(b);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState(initialCurrency);
  const [showCurPick, setShowCurPick] = useState(false);
  const [fromKey, setFromKey] = useState(aKey);
  const [date, setDate] = useState(isoDate(new Date()));
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const toKey = fromKey === aKey ? bKey : aKey;
  const amountNum = parseFloat(String(amount).replace(",", "."));
  const canSave = Number.isFinite(amountNum) && amountNum > 0 && !saving;

  async function handleSave() {
    if (!canSave) return;
    setSaving(true);
    try {
      await onSave({
        date: new Date(date).toISOString(),
        amount: amountNum,
        currency,
        fromKey,
        toKey,
        note: note.trim(),
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="pw-dialog-backdrop"
      style={{
        // z-index arbitraire mais suffisant : ce voile est un DESCENDANT du
        // .app-modal (z-index 100) posé par ModalWrapper autour de DebtScreen,
        // donc il crée sa propre pile à l'intérieur de celle-ci — il n'a pas
        // besoin de rivaliser avec les paliers globaux (tabbar 90, tx-modal 110).
        position: "fixed", inset: 0, zIndex: 60,
        background: "rgba(0,0,0,0.4)",
        // Dialogue CENTRÉ, et non plus feuille collée en bas. Le remplissage
        // est ce qui garantit le centrage réel : sans lui, un contenu plus haut
        // que l'écran (clavier ouvert, petit téléphone) déborde hors des deux
        // bords au lieu de pouvoir défiler.
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="pw-dialog-panel"
        style={{
          // Le 640 précédent dépassait la largeur de la coquille de l'app
          // (--app-shell-width, 480) : la feuille était plus large que l'app
          // elle-même dès qu'on avait la place. On s'aligne dessus.
          width: "100%", maxWidth: "var(--app-shell-width)",
          // Le dialogue ne dépasse jamais l'écran ; c'est SON contenu qui
          // défile, pas la page derrière.
          maxHeight: "100%", overflowY: "auto",
          background: "var(--bg-card)", borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px 4px" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, margin: 0 }}>{t("debt_add_transfer")}</h3>
          <button
            onClick={onClose}
            aria-label={t("debt_transfer_close")}
            style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--rule)", border: "none", color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}
          >
            ✕
          </button>
        </div>
        <div style={{ padding: "14px 20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={fieldLabelStyle}>{t("debt_transfer_amount_label")}</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                style={{
                  // `minWidth: 0` est ce qui rend `flex: 1` effectif ici. Un
                  // élément flex a `min-width: auto`, et un <input> porte une
                  // largeur INTRINSÈQUE (sa taille en caractères) bien plus
                  // grande que la place disponible : sans cette ligne il refuse
                  // de rétrécir et pousse le sélecteur de devise hors du
                  // dialogue, où il devient inatteignable.
                  flex: 1, minWidth: 0,
                  fontSize: 22, fontWeight: 600, fontFamily: "var(--font-display)",
                  background: "var(--bg)", border: "1.5px solid var(--rule)", borderRadius: "var(--radius-md)",
                  padding: "10px 14px", color: "var(--ink)", outline: "none",
                }}
              />
              <button
                onClick={() => setShowCurPick(!showCurPick)}
                style={{
                  // Symétrique du `minWidth: 0` ci-dessus : c'est le champ qui
                  // absorbe la contrainte de largeur, jamais ce bouton.
                  width: 82, flexShrink: 0,
                  background: "var(--bg)", border: "1.5px solid var(--rule)", borderRadius: "var(--radius-md)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 14, fontWeight: 600, color: "var(--ink)",
                }}
              >
                {currency} <i className="ti ti-chevron-down" style={{ fontSize: 11 }} aria-hidden="true" />
              </button>
            </div>
            {showCurPick && (
              <div style={{ marginTop: 8 }}>
                <CurrencyPillPicker
                  currency={currency}
                  onSelect={(code) => { setCurrency(code); setShowCurPick(false); }}
                  defaultCurrency={defaultCurrency}
                  enabledCurrencies={enabledCurrencies}
                  updateEnabledCurrencies={updateEnabledCurrencies}
                  t={t}
                />
              </div>
            )}
          </div>

          <div>
            <label style={fieldLabelStyle}>{t("debt_transfer_who_label")}</label>
            <div style={{ display: "flex", gap: 8 }}>
              {[a, b].map((m) => {
                const key = getMemberKey(m);
                const other = key === aKey ? b : a;
                const sel = fromKey === key;
                return (
                  <button
                    key={key}
                    onClick={() => setFromKey(key)}
                    style={{
                      // Même raison que le champ montant : sans `minWidth: 0`,
                      // ces boutons ne rétrécissent pas sous la largeur de leur
                      // texte. Sans effet avec des prénoms courts, mais c'est ce
                      // qui les empêche de déborder avec un prénom long.
                      flex: 1, minWidth: 0,
                      display: "flex", alignItems: "center", gap: 8, padding: "10px 12px",
                      borderRadius: "var(--radius-md)",
                      border: sel ? "1.5px solid var(--lavi)" : "1.5px solid var(--rule)",
                      background: sel ? "var(--lavi-light)" : "var(--bg)",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--bg-card)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0 }}>
                      {m.name?.[0]?.toUpperCase() || "?"}
                    </span>
                    <span style={{ fontSize: 12.5, lineHeight: 1.3, minWidth: 0, overflow: "hidden" }}>
                      <b style={{ display: "block", fontSize: 12.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</b>
                      <small style={{ color: "var(--ink-3)", fontSize: 10.5, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {t("debt_transfer_sends_to_short").replace("{other}", other.name)}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={fieldLabelStyle}>{t("debt_transfer_date_label")}</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              // `rangeInputStyle` porte `flex: 1`, sans effet ici : le parent
              // est un bloc, pas un conteneur flex. Le champ restait donc à sa
              // largeur intrinsèque, plus étroit que tous les autres.
              style={{ ...rangeInputStyle, width: "100%" }}
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>{t("debt_transfer_note_label")}</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("debt_transfer_note_placeholder")}
              style={{
                width: "100%", background: "var(--bg)", border: "1.5px solid var(--rule)", borderRadius: "var(--radius-md)",
                padding: "10px 12px", color: "var(--ink)", fontSize: 13, fontFamily: "var(--font-sans)", outline: "none",
              }}
            />
          </div>

          <button
            onClick={handleSave}
            disabled={!canSave}
            style={{
              marginTop: 2, width: "100%", padding: "13px 0", borderRadius: "var(--radius-md)", border: "none",
              background: "var(--lavi)", color: "#fff", fontSize: 14, fontWeight: 600,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              opacity: canSave ? 1 : 0.5,
            }}
          >
            <i className="ti ti-arrows-exchange" aria-hidden="true" />
            {t("debt_transfer_save")}
          </button>
        </div>
      </div>
    </div>
  );
}

const fieldLabelStyle = {
  display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase",
  letterSpacing: "0.04em", color: "var(--ink-3)", marginBottom: 6,
};

function Avatar({ name, color, offset }) {
  const colorMap = {
    sky: { bg: "var(--sky-light)", text: "var(--sky)" },
    blush: { bg: "var(--blush-light)", text: "var(--blush)" },
  };
  const c = colorMap[color];
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: c.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 15,
        fontWeight: 500,
        color: c.text,
        border: "2px solid var(--bg-card)",
        marginRight: offset ? -8 : 0,
      }}
    >
      {name?.[0]?.toUpperCase() || "?"}
    </div>
  );
}

const navBtnStyle = {
  width: 30,
  height: 30,
  borderRadius: "50%",
  background: "var(--bg-card)",
  border: "0.5px solid var(--rule)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const rangeInputStyle = {
  flex: 1,
  padding: "8px 10px",
  borderRadius: "var(--radius-md)",
  border: "0.5px solid var(--rule)",
  background: "var(--bg-card)",
  fontSize: 13,
  color: "var(--ink)",
};
