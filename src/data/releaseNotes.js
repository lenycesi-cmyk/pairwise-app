// Notes de version — ÉCRITES À LA MAIN, et c'est délibéré.
//
// Une génération automatique à partir des commits ne serait pas lisible : elle
// dirait « corrige la zone morte temporelle » là où l'utilisateur doit lire
// « l'ajout de transaction remarche ». Le prix est un entretien : sans quelques
// lignes ajoutées ici à chaque lot livré, la feuille se tait.
//
// Ordre : le plus RÉCENT en premier. `version` sert de clé de comparaison — on
// prend la date au format `AAAA.MM.JJ`, qui se trie comme une chaîne et se lit
// comme une date, l'app n'ayant par ailleurs aucun numéro de version.
//
// `icon` est un emoji : le fichier est du contenu, pas de l'interface, et une
// classe d'icône y ferait entrer une dépendance de rendu.

export const RELEASE_NOTES = [
  {
    version: "2026.12.09",
    date: "2026-12-09",
    items: [
      {
        icon: "\ud83d\udc46",
        fr: { title: "Ouvrir une d\u00e9pense depuis le suivi des dettes", body: "Dans \u00ab Qui doit quoi \u00bb, les d\u00e9penses partag\u00e9es et les remboursements portent d\u00e9sormais un chevron : touchez la ligne pour ouvrir la transaction, la corriger, puis revenir \u2014 l'\u00e9cran des dettes vous attend o\u00f9 vous l'aviez laiss\u00e9, m\u00eame p\u00e9riode comprise. Les virements et les r\u00e8glements n'en ont pas : ce sont des \u00e9critures saisies \u00e0 la main, sans transaction derri\u00e8re elles, et ils gardent leur corbeille." },
        en: { title: "Open an expense from the debt tracker", body: "In \u201cWho owes what\u201d, shared expenses and refunds now carry a chevron: tap the row to open the transaction, fix it, then come back \u2014 the debt screen is waiting where you left it, period and all. Transfers and settlements have no chevron: they are hand-entered records with no transaction behind them, and they keep their bin icon." },
      },
    ],
  },
  {
    version: "2026.11.19",
    date: "2026-11-19",
    items: [
      {
        icon: "\ud83d\udd0e",
        fr: { title: "Filtrer l'historique sur les revenus, les d\u00e9penses ou les investissements", body: "Le panneau de filtres des Transactions gagne une ligne \u00ab Type \u00bb. Jusqu'ici, isoler ses revenus supposait de passer par la cat\u00e9gorie \u2014 et aucun choix de cat\u00e9gorie ne montrait TOUS les investissements, qui se r\u00e9partissent entre \u00ab Investissements \u00bb et \u00ab \u00c9pargne \u00bb. Le type les rassemble. Il accorde aussi le reste du panneau : demander les revenus ne propose plus les 21 cat\u00e9gories de d\u00e9penses, et changer de type efface une cat\u00e9gorie devenue incompatible plut\u00f4t que de vider la liste sans rien dire." },
        en: { title: "Filter your history by income, expenses or investments", body: "The Transactions filter panel gains a \u201cType\u201d row. Until now, isolating your income meant going through the category \u2014 and no single category showed ALL your investments, which are split between \u201cInvestments\u201d and \u201cSavings\u201d. The type brings them together. It also keeps the rest of the panel in step: asking for income no longer offers the 21 expense categories, and switching type clears a category that no longer fits instead of emptying the list without a word." },
      },
    ],
  },
  {
    version: "2026.11.09",
    date: "2026-11-09",
    items: [
      {
        icon: "\ud83d\udcf1",
        fr: { title: "Plus rien ne passe sous l'heure et la batterie sur iPhone", body: "Install\u00e9e sur l'\u00e9cran d'accueil d'un iPhone \u00e0 encoche ou \u00e0 Dynamic Island, l'app commen\u00e7ait tout en haut de l'\u00e9cran : le logo, le bouton Connexion et les titres d'onglets se retrouvaient cach\u00e9s derri\u00e8re l'heure et la batterie. Toutes les barres du haut descendent maintenant sous la barre d'\u00e9tat, et celles du bas s'arr\u00eatent au-dessus de la barre de navigation du t\u00e9l\u00e9phone." },
        en: { title: "Nothing sits under the clock and battery on iPhone any more", body: "Installed on the home screen of an iPhone with a notch or a Dynamic Island, the app started at the very top of the screen: the logo, the Log in button and the tab titles ended up hidden behind the clock and the battery. Every top bar now sits below the status bar, and the bottom ones stop above the phone's navigation bar." },
      },
    ],
  },
  {
    version: "2026.10.19",
    date: "2026-10-19",
    items: [
      {
        icon: "\ud83d\udd0d",
        fr: { title: "Descendre jusqu'aux transactions depuis « Dépenses par catégorie »", body: "Le widget s'arrêtait à la sous-catégorie : pour savoir ce qu'il y avait dans « Mariages », il fallait quitter l'écran. Une seconde flèche, sur chaque sous-catégorie, déplie maintenant les mouvements de la période, du plus récent au plus ancien. Touchez-en un pour l'ouvrir. Au-delà de huit, le reste se déplie à la demande. Sur l'Accueil et le Flux, chaque ligne affiche la part qui vous revient, celle-là même qui a été comptée dans le total au-dessus." },
        en: { title: "Drill down to transactions from “Spending by category”", body: "The widget stopped at the subcategory: to find out what was inside “Weddings”, you had to leave the screen. A second arrow, on every subcategory, now unfolds the period's movements, newest first. Tap one to open it. Past eight, the rest unfolds on demand. On Home and Flow, each row shows the share that falls to you — the very one counted in the total above." },
      },
    ],
  },
  {
    version: "2026.09.23.1",
    date: "2026-09-23",
    items: [
      {
        icon: "\u2195\ufe0f",
        fr: { title: "Trier l'historique par montant", body: "Dans le panneau des filtres, une section « Trier par » range la liste du plus gros mouvement au plus petit, ou l'inverse. Un revenu et une dépense se comparent par leur taille, et les montants en devises étrangères sont convertis avant d'être comparés. La liste devient alors une seule suite, chaque ligne portant sa date. L'ordre revient à la date à la réouverture de l'écran." },
        en: { title: "Sort your history by amount", body: "In the filter panel, a “Sort by” section orders the list from the largest movement to the smallest, or the other way round. Income and expenses are compared by size, and amounts in foreign currencies are converted before being compared. The list then becomes a single run, each row carrying its date. The order goes back to date when you reopen the screen." },
      },
    ],
  },
  {
    version: "2026.09.23",
    date: "2026-09-23",
    items: [
      {
        icon: "\ud83d\udc65",
        fr: { title: "Le filtre par membre montre enfin tout ce qui vous concerne", body: "Dans l'historique, filtrer sur votre nom ne gardait que les transactions que vous aviez payées. Une dépense avancée par votre partenaire et partagée à deux — la moitié de la vie d'un couple — n'apparaissait donc pas. Le filtre garde maintenant tout ce qui vous concerne : ce que vous avez payé, et ce dont le partage vous attribue une part." },
        en: { title: "The member filter finally shows everything that involves you", body: "In the history, filtering on your name only kept transactions you had paid for. An expense fronted by your partner and split between you — half of a couple's life — therefore did not show up. The filter now keeps everything that involves you: what you paid for, and whatever the split gives you a share of." },
      },
    ],
  },
  {
    version: "2026.09.16.1",
    date: "2026-09-16",
    items: [
      {
        icon: "\ud83e\uddfe",
        fr: { title: "Un remboursement peut enfin ajuster vos dettes", body: "Quand l'un de vous encaisse le remboursement d'une dépense partagée — une assurance, un employeur, un ami — le suivi des dettes ne bougeait pas : il ne regardait que les dépenses. En saisissant le revenu, une case « Rembourse une dépense partagée » apparaît désormais si le revenu ne vous revient pas à vous seul. Cochée, elle annonce le montant que vous rendrez, et le remboursement apparaît dans l'historique des dettes. Rien ne change pour ce qui est déjà enregistré : les revenus communs, salaires compris, restent hors du calcul tant que la case n'est pas cochée." },
        en: { title: "A refund can finally adjust your debts", body: "When one of you receives a refund for a shared expense — insurance, an employer, a friend — debt tracking did not move: it only looked at expenses. When entering the income, a “Refunds a shared expense” checkbox now appears if the income is not yours alone. Ticked, it states the amount you will give back, and the refund shows up in the debt history. Nothing changes for what is already recorded: shared income, salaries included, stays out of the calculation unless the box is ticked." },
      },
    ],
  },
  {
    version: "2026.09.16",
    date: "2026-09-16",
    items: [
      {
        icon: "\ud83c\udff7\ufe0f",
        fr: { title: "Les remboursements se déduisent des dépenses par tag", body: "Une facture de 300 € remboursée à 250 € restait affichée à 300 € : le widget « Dépenses par tag » ne comptait que les dépenses, et le remboursement n'apparaissait nulle part. Les revenus étiquetés se soustraient maintenant du total, et l'historique du tag les montre en vert, par date." },
        en: { title: "Refunds now count against your spending by tag", body: "A €300 bill refunded €250 still showed as €300: the “Spending by tag” widget only counted expenses, and the refund appeared nowhere. Tagged income is now subtracted from the total, and the tag's history shows it in green, by date." },
      },
      {
        icon: "\ud83d\udcf1",
        fr: { title: "En-tête lisible sur les téléphones étroits", body: "Dans Rapports et Flux, le bouton menu, le sélecteur de mois et les boutons devise se chevauchaient ou sortaient de l'écran sur les appareils de moins de 390 px de large. Ils se réduisent maintenant ensemble, comme sur l'Accueil." },
        en: { title: "A readable header on narrow phones", body: "In Reports and Flow, the menu button, the month selector and the currency buttons overlapped or ran off the screen on devices under 390 px wide. They now scale down together, as on Home." },
      },
    ],
  },
  {
    version: "2026.09.05",
    date: "2026-09-05",
    items: [
      {
        icon: "\ud83d\udcb6",
        fr: { title: "Prévenu quand votre partenaire ajoute un virement", body: "Dans le suivi des dettes, un virement changeait le solde sans que rien ne le signale : on ne le découvrait qu'en rouvrant l'écran. Une notification part maintenant, comme pour un règlement. Elle se désactive dans Réglages > Notifications." },
        en: { title: "Get notified when your partner adds a transfer", body: "In debt tracking, a transfer changed the balance with nothing to announce it: you only found out by reopening the screen. A notification is now sent, as for a settlement. You can turn it off in Settings > Notifications." },
      },
    ],
  },
  {
    version: "2026.08.21.1",
    date: "2026-08-21",
    items: [
      {
        icon: "📲",
        fr: { title: "Le nouveau logo arrive enfin sur votre téléphone", body: "L'icône restait l'ancienne : l'app gardait en mémoire la version précédente et la resservait sans jamais aller chercher la nouvelle. Elle se met à jour au prochain lancement." },
        en: { title: "The new logo finally reaches your phone", body: "The icon was still the old one: the app kept the previous version in memory and served it back without ever fetching the new one. It updates on your next launch." },
      },
      {
        icon: "🔲",
        fr: { title: "Une icône aux angles arrondis", body: "Sur l'écran de lancement, elle apparaissait en carré à angles vifs. Elle a maintenant sa propre version arrondie, en plus de celle que le système recadre lui-même." },
        en: { title: "An icon with rounded corners", body: "On the launch screen it showed up as a hard-cornered square. It now has its own rounded version, alongside the one the system crops itself." },
      },
    ],
  },
  {
    version: "2026.08.21",
    date: "2026-08-21",
    items: [
      {
        icon: "🪙",
        fr: { title: "PairWise a un nouveau logo", body: "Une barre et une pièce qui passe derrière elle. Il remplace les deux cygnes en origami, et il est enfin le même partout : l'app en affichait deux différents selon l'écran." },
        en: { title: "PairWise has a new logo", body: "A bar, and a coin passing behind it. It replaces the two origami swans, and it is finally the same everywhere: the app used to show two different marks depending on the screen." },
      },
      {
        icon: "✨",
        fr: { title: "Un écran de lancement animé", body: "Au démarrage, la pièce roule et vient se caler derrière la barre. Elle occupe l'instant où l'app se charge, à la place de l'écran blanc." },
        en: { title: "An animated launch screen", body: "On startup, the coin rolls in and settles behind the bar. It fills the moment the app takes to load, in place of the blank screen." },
      },
      {
        icon: "📱",
        fr: { title: "L'icône ne se fait plus rogner", body: "Sur Android, l'icône était recadrée en rond et son cadre carré s'y coupait de travers. Le nouveau dessin tient dans la zone garantie, et pèse 1 Ko au lieu de 390." },
        en: { title: "The app icon no longer gets clipped", body: "On Android the icon is cropped into a circle, and its square frame was being cut off at an angle. The new mark fits inside the guaranteed area — and weighs 1 KB instead of 390." },
      },
    ],
  },
  {
    version: "2026.08.19.2",
    date: "2026-08-19",
    items: [
      {
        icon: "🤝",
        fr: { title: "Régler vos comptes mois par mois", body: "« Marquer comme réglé » fonctionne maintenant sur les vues Mois et Période, et pas seulement sur le Total. Régler juin laisse juillet intact." },
        en: { title: "Settle up month by month", body: "“Mark as settled” now works on the Month and Period views, not just the Total. Settling June leaves July untouched." },
      },
      {
        icon: "🧾",
        fr: { title: "L'historique des règlements", body: "Une section « Règlements passés » en bas du suivi des dettes garde chaque règlement avec son montant, son sens et sa période. Un règlement de trop se supprime, et la dette redevient due." },
        en: { title: "A history of settlements", body: "A “Past settlements” section at the bottom of the debt tracker keeps every settlement with its amount, direction and period. Delete one by mistake and the debt is owed again." },
      },
      {
        icon: "💱",
        fr: { title: "Vos devises dans le suivi des dettes", body: "Le bouton de devise y propose enfin votre liste, comme à l'ajout d'une transaction — avec le panneau « Gérer ». Il affichait sept devises figées, ignorant celles que vous aviez ajoutées ou retirées." },
        en: { title: "Your currencies in the debt tracker", body: "Its currency button finally offers your own list, just like adding a transaction — “Manage” panel included. It used to show seven fixed currencies, ignoring the ones you had added or removed." },
      },
    ],
  },
  {
    version: "2026.08.19.1",
    date: "2026-08-19",
    items: [
      {
        icon: "🎁",
        fr: { title: "« Cadeau » ne veut plus dire dollar canadien", body: "Un mot contenant par hasard les lettres d'une devise la sélectionnait : « cadeau » passait en CAD, « France » en franc suisse, « livret » en livre. Pire, cette devise devenait ensuite celle proposée par défaut pour toutes tes saisies suivantes. Corrigé." },
        en: { title: "“Cadeau” no longer means Canadian dollar", body: "A word that happened to contain a currency's letters would select it: “cadeau” became CAD, “France” Swiss francs, “livret” pounds. Worse, that currency then became the default for every later entry. Fixed." },
      },
    ],
  },
  {
    version: "2026.08.19",
    date: "2026-08-19",
    items: [
      {
        icon: "🤝",
        fr: { title: "Le partage ne repart plus de zéro", body: "Sur un téléphone un peu lent, une dépense pouvait être enregistrée à 100 % pour toi au lieu du partage habituel : l'app se croyait un instant en espace solo, le temps de charger. Corrigé." },
        en: { title: "Sharing no longer resets itself", body: "On a slower phone, an expense could be saved as 100 % yours instead of your usual split: the app briefly thought it was a solo space while loading. Fixed." },
      },
      {
        icon: "💱",
        fr: { title: "La devise se souvient enfin", body: "L'ajout de transaction s'ouvrait parfois sur la mauvaise devise, sans tenir compte de celle de ta dernière saisie. Elle se met désormais à jour dès que tes données sont là." },
        en: { title: "The currency finally remembers", body: "Adding a transaction sometimes opened on the wrong currency, ignoring the one from your last entry. It now updates as soon as your data arrives." },
      },
      {
        icon: "↔️",
        fr: { title: "Ajouter un virement : tout tient à l'écran", body: "La fenêtre est centrée, et le sélecteur de devise ne sort plus du cadre — il était devenu impossible à toucher sur certains téléphones." },
        en: { title: "Add a transfer: everything fits on screen", body: "The dialog is centred, and the currency selector no longer runs off the edge — it had become impossible to tap on some phones." },
      },
    ],
  },
  {
    version: "2026.08.17",
    date: "2026-08-17",
    items: [
      {
        icon: "🏷",
        fr: { title: "Tes tags en accès rapide sont à toi", body: "Chacun sa liste : tu ne vois plus les tags favoris de ta/ton partenaire, et inversement. Vous partez tous les deux de la liste actuelle, puis chacun la fait évoluer de son côté." },
        en: { title: "Your quick tags are yours alone", body: "Everyone gets their own list: you no longer see your partner's favourite tags, nor they yours. You both start from the current list, then each list evolves on its own." },
      },
      {
        icon: "📅",
        fr: { title: "La liste des transactions suit le mois choisi", body: "Changer de mois sur l'Accueil filtre aussi le widget « toutes les transactions », qui affichait jusqu'ici tout l'historique." },
        en: { title: "The transaction list follows the selected month", body: "Switching months on Home now also filters the “all transactions” widget, which until now showed the entire history." },
      },
      {
        icon: "🧷",
        fr: { title: "L'écran ne descend plus tout seul", body: "Ouvrir l'ajout de transaction faisait parfois défiler l'écran vers le bas avant même la première frappe." },
        en: { title: "The screen no longer scrolls by itself", body: "Opening the add-transaction screen sometimes scrolled down before you had typed a thing." },
      },
    ],
  },
  {
    version: "2026.08.16",
    date: "2026-08-16",
    items: [
      {
        icon: "📱",
        fr: { title: "Un en-tête à la taille de ton téléphone", body: "Sélecteur de période, devise et personnalisation s'ajustent maintenant à la largeur de l'écran. Sur les téléphones étroits, certains boutons sortaient du cadre." },
        en: { title: "A header that fits your phone", body: "The period selector, currency and customise buttons now scale to your screen width. On narrow phones, some of them ran off the edge." },
      },
      {
        icon: "👥",
        fr: { title: "« Pour » est pré-rempli comme « payé par »", body: "L'ajout de transaction reprend ta dernière répartition en entier, partage avancé compris — le champ restait vide auparavant." },
        en: { title: "“For” is prefilled just like “paid by”", body: "Adding a transaction now carries over your last split in full, advanced splits included — the field used to come up empty." },
      },
    ],
  },
  {
    version: "2026.08.15.1",
    date: "2026-08-15",
    items: [
      {
        icon: "\ud83c\udfe0",
        fr: { title: "L'accueil du site, c'est l'app", body: "pairwise.finance affiche d\u00e9sormais le m\u00eame \u00e9cran d'accueil que l'app. Ta premi\u00e8re saisie te suit : tu ne la retapes plus en arrivant." },
        en: { title: "The site's home is the app", body: "pairwise.finance now shows the same home screen as the app. Your first entry follows you across \u2014 no retyping on arrival." },
      },
    ],
  },
  {
    version: "2026.08.15",
    date: "2026-08-15",
    items: [
      {
        icon: "🎙",
        fr: { title: "Dictée : « payé par » et « pour »", body: "Dis « 20 € resto payé par Nicolas pour nous deux » et l'attribution se remplit toute seule." },
        en: { title: "Voice: “paid by” and “for”", body: "Say “€20 dinner paid by Nicolas for both of us” and the attribution fills itself in." },
      },
      {
        icon: "🧹",
        fr: { title: "Description enfin propre", body: "Ce que la dictée a compris — tag, membre, catégorie — ne traîne plus dans la description. Sauf si c'était le seul mot dit : mieux vaut une redondance qu'un champ vide." },
        en: { title: "A clean description at last", body: "Whatever voice entry understood — tag, member, category — no longer lingers in the description. Unless it was the only word said: better redundant than empty." },
      },
    ],
  },
  {
    version: "2026.08.14.6",
    date: "2026-08-14",
    items: [
      {
        icon: "⌨️",
        fr: { title: "Ajout d'actif : le champ touché monte vraiment", body: "Toucher « Nom » dégage désormais « Valeur actuelle » et « Montant investi » sous le champ, sans faire défiler." },
        en: { title: "Add asset: the focused field really moves up", body: "Tapping “Name” now clears “Current value” and “Amount invested” below the field, with no scrolling." },
      },
    ],
  },
  {
    version: "2026.08.14.5",
    date: "2026-08-14",
    items: [
      {
        icon: "⌨️",
        fr: { title: "Saisie de transaction : le champ touché monte en haut", body: "Toucher « Description » remonte l'écran jusqu'à dégager les catégories, sans avoir à faire défiler. Le titre de la section reste visible." },
        en: { title: "Transaction entry: the focused field goes up", body: "Tapping “Description” scrolls up far enough to clear the categories, with no manual scrolling. The section title stays visible." },
      },
    ],
  },
  {
    version: "2026.08.14.4",
    date: "2026-08-14",
    items: [
      {
        icon: "⌨️",
        fr: { title: "Le champ touché monte vraiment en haut", body: "Même en bas du formulaire d'actif : la place manquante pour défiler est ajoutée le temps de la saisie, puis rendue." },
        en: { title: "The focused field really goes to the top", body: "Even at the bottom of the asset form: the missing scroll room is added while you type, then given back." },
      },
    ],
  },
  {
    version: "2026.08.14.3",
    date: "2026-08-14",
    items: [
      {
        icon: "⌨️",
        fr: { title: "Champs de saisie et clavier", body: "Dans l'ajout d'un actif, toucher un champ de texte remonte l'écran une fois le clavier ouvert, au lieu de laisser le champ coincé au milieu." },
        en: { title: "Text fields and keyboard", body: "In the add-asset form, tapping a text field scrolls the screen once the keyboard is up, instead of leaving the field stuck mid-screen." },
      },
    ],
  },
  {
    version: "2026.08.14.2",
    date: "2026-08-14",
    items: [
      {
        icon: "⚡",
        fr: { title: "Défilement automatique partout", body: "Budgets, actifs, objectifs et récurrences suivent la saisie de transaction : les panneaux qu'on ouvre remontent d'eux-mêmes à l'écran." },
        en: { title: "Auto-scroll everywhere", body: "Budgets, assets, goals and recurring rules now behave like transaction entry: panels scroll themselves into view when opened." },
      },
    ],
  },
  {
    version: "2026.08.14.1",
    date: "2026-08-14",
    items: [
      {
        icon: "✨",
        fr: { title: "Cette fenêtre, au bon moment", body: "Les nouveautés s'affichent maintenant à l'ouverture de l'app après une mise à jour, et plus seulement depuis les Réglages." },
        en: { title: "This sheet, at the right time", body: "What's new now appears when you open the app after an update, not only from Settings." },
      },
    ],
  },
  {
    version: "2026.08.14",
    date: "2026-08-14",
    items: [
      {
        icon: "🗂",
        fr: { title: "Archiver plutôt que supprimer", body: "Budgets, objectifs, tags et actifs se rangent dans une section « Archivés » au lieu de disparaître. Un budget archivé garde son historique de périodes." },
        en: { title: "Archive instead of deleting", body: "Budgets, goals, tags and assets move to an “Archived” section instead of vanishing. An archived budget keeps its period history." },
      },
      {
        icon: "🙈",
        fr: { title: "Masquer les montants", body: "Un œil dans l'en-tête du Patrimoine remplace les chiffres par des points — de quoi montrer un écran sans montrer ce qu'on possède." },
        en: { title: "Hide amounts", body: "An eye in the Wealth header replaces figures with dots — show a screen without showing what you own." },
      },
      {
        icon: "↩️",
        fr: { title: "Retour plus juste", body: "Le bouton retour ramène à l'onglet d'où l'on vient, à l'endroit exact où on l'avait laissé, au lieu de renvoyer à l'Accueil tout en haut." },
        en: { title: "Better back button", body: "Back returns to the tab you came from, at the exact spot you left it, instead of jumping to Home at the top." },
      },
      {
        icon: "⚡",
        fr: { title: "Saisie sans faire défiler", body: "Catégorie, sous-catégorie, membres, récurrence et tags remontent d'eux-mêmes à l'écran quand on les ouvre." },
        en: { title: "Entry without scrolling", body: "Category, subcategory, members, recurrence and tags scroll themselves into view when opened." },
      },
      {
        icon: "🗓",
        fr: { title: "Sélecteur de période", body: "Flèches et choix du mois réunis en un seul bouton, mois abrégés pour une largeur stable, et période personnalisée qui affiche enfin les bonnes dates." },
        en: { title: "Period selector", body: "Arrows and month picker merged into one control, abbreviated months for a stable width, and a custom period that finally shows the right dates." },
      },
      {
        icon: "👤",
        fr: { title: "Espace solo", body: "Seul, tout ce qui suppose deux personnes disparaît — suivi des dettes, « payé par », propriétaire d'un actif. Au passage, les dépenses ne sont plus comptées pour moitié dans les budgets personnels." },
        en: { title: "Solo space", body: "On your own, everything that assumes two people is hidden — debt tracking, “paid by”, asset ownership. Personal budgets also stop counting only half of your spending." },
      },
    ],
  },
];

// Version la plus récente publiée, ou null si le fichier est vide.
export const LATEST_RELEASE = RELEASE_NOTES[0]?.version || null;
