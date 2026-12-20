"use strict";
/* ============ helpers ============ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = p => p + Math.random().toString(36).slice(2, 8);
const ds = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const r2 = n => Math.round(n * 100) / 100;
const r3 = n => Math.round(n * 1000) / 1000;
let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ============ i18n ============ */
const T = {
  ka: { send_code: "კოდის გაგზავნა", code_title: "შეიყვანე კოდი", code_sent: "6-ნიშნა კოდი გავგზავნეთ:", code_note: "კოდი მოქმედებს 10 წუთი. თუ არ ჩანს, შეამოწმე Spam / Junk.", resend: "ხელახლა გაგზავნა", resend_in: "ხელახლა გაგზავნა {s} წმ-ში", change_email: "სხვა ელფოსტა", code_how: "პაროლი არ გჭირდება — ელფოსტაზე მოგივა ერთჯერადი კოდი.", e_bad_code: "კოდი არასწორია ან ვადა გაუვიდა", e_no_account: "ამ ელფოსტით ანგარიში არ მოიძებნა", e_email_failed: "წერილი ვერ გაიგზავნა ამ მისამართზე. სცადე მოგვიანებით ან დაგვიკავშირდი.", e_wait: "ახალი კოდი მოითხოვე 1 წუთში", teamnote: "დაამატე თანამშრომლის სახელი და ელფოსტა. ის შევა ერთჯერადი კოდით, რომელიც მის ელფოსტაზე მოვა — პაროლი არ სჭირდება. მოლარე ხედავს მხოლოდ სალაროს, მენეჯერი — ოპერაციებს, ფინანსებს მხოლოდ მფლობელი.", acc_note: "შესვლა ხდება ერთჯერადი კოდით ამ ელფოსტაზე.", madeby: "შექმნა", dash: "დაფა", pos: "სალარო", menu: "მენიუ და რეცეპტები", stock: "საწყობი", purchases: "შესყიდვები", waste: "ჩამოწერა", expenses: "ხარჯები", reports: "მოგება-ზარალი", settings: "პარამეტრები", shift: "ჩემი ცვლა",
    g_ops: "ოპერაციები", g_money: "ფინანსები", g_sys: "სისტემა", owner: "მფლობელი", manager: "მენეჯერი", cashier: "მოლარე",
    today: "დღეს", d7: "7 დღე", d30: "30 დღე", month: "ეს თვე", lastmonth: "წინა თვე",
    revenue: "შემოსავალი", orders: "შეკვეთები", avgcheck: "საშუალო ჩეკი", foodcost: "Food cost", grossm: "მთლიანი მარჟა", netprofit: "წმინდა მოგება",
    salescost: "გაყიდვები და თვითღირებულება", byday: "დღეების მიხედვით", cost: "თვითღირებულება", sales: "გაყიდვები", topitems: "ყველაზე გაყიდვადი", qty: "რაოდ.", margin: "მარჟა", lowstock: "მარაგი იწურება", allgood: "ყველა მარაგი საკმარისია", order: "შეკვეთა", hours: "დატვირთვა საათების მიხედვით", hours_s: "შეკვეთები · კვირის დღე × საათი", eng: "მენიუს ინჟინერია", eng_s: "პოპულარობა × მარჟა · ბოლო 30 დღე",
    stars: "ვარსკვლავები", stars_s: "პოპულარული და მომგებიანი — შეინარჩუნე", plow: "მუშა ცხენები", plow_s: "პოპულარული, დაბალი მარჟა — გაზარდე ფასი ან შეამცირე ღირებულება", puzz: "თავსატეხები", puzz_s: "მომგებიანი, მაგრამ იშვიათად იყიდება — უკეთ გამოაჩინე", dogs: "სუსტები", dogs_s: "არც პოპულარული, არც მომგებიანი — ამოიღე ან შეცვალე",
    paysplit: "გადახდის მეთოდები", cash: "ნაღდი", card: "ბარათი", cats: "კატეგორიები", all: "ყველა", cart: "შეკვეთა", empty_cart: "აირჩიე პროდუქტი", subtotal: "ჯამი", discount: "ფასდაკლება", vat: "დღგ", total: "სულ", pay_cash: "ნაღდი", pay_card: "ბარათი", clear: "გასუფთავება", paid: "გადახდილია", receipt: "ჩეკი", print: "ბეჭდვა", close: "დახურვა", thanks: "გმადლობთ!",
    item: "პროდუქტი", category: "კატეგორია", price: "ფასი", fcp: "Food cost %", sold30: "გაყიდვა 30დ", newitem: "+ ახალი პროდუქტი", search: "ძებნა", recipe: "რეცეპტი", ingredient: "ინგრედიენტი", addline: "+ ინგრედიენტი", addsub: "+ მენიუს პროდუქტი (კომბო)", pack: "შეფუთვა", portioncost: "პორციის ღირებულება", netprice: "ფასი დღგ-ს გარეშე", suggested: "რეკომენდებული ფასი", target: "სამიზნე", save: "შენახვა", del: "წაშლა", cancel: "გაუქმება", name: "დასახელება", emoji: "ხატულა", active: "აქტიურია მენიუში",
    breakdown: "ღირებულების სტრუქტურა", unit: "ერთ.", unitcost: "ფასი/ერთ.", wastepct: "დანაკარგი %", effcost: "რეალ. ფასი", instock: "მარაგი", value: "ღირებულება", minst: "მინ.", supplier: "მომწოდებელი", status: "სტატუსი", ok: "კარგი", low: "იწურება", out: "ამოიწურა", newing: "+ ახალი ინგრედიენტი", receive: "მიღება", writeoff: "ჩამოწერა", stockvalue: "მარაგის ღირებულება", stocktake: "ინვენტარიზაცია", counted: "დათვლილი", variance: "სხვაობა", apply: "გატარება",
    newpurchase: "+ ახალი შესყიდვა", date: "თარიღი", lines: "პოზიციები", amount: "თანხა", invoice: "ინვოისი", linetotal: "ჯამი", reason: "მიზეზი", r_spoil: "გაფუჭდა", r_drop: "დაიღვარა / დაეცა", r_staff: "პერსონალის კვება", r_expired: "ვადა გაუვიდა", r_other: "სხვა", newexpense: "+ ახალი ხარჯი", e_rent: "იჯარა", e_salary: "ხელფასები", e_util: "კომუნალური", e_mkt: "მარკეტინგი", e_soft: "პროგრამები", e_other: "სხვა", monthly: "ყოველთვიური", once: "ერთჯერადი", period: "პერიოდულობა",
    pl: "მოგება-ზარალის უწყისი", grossrev: "შემოსავალი (დღგ-ით)", vatout: "დღგ გაყიდვებიდან", netrev: "წმინდა შემოსავალი", cogs: "თვითღირებულება (რეცეპტებით)", wastec: "ჩამოწერა", grossp: "მთლიანი მოგება", opex: "საოპერაციო ხარჯები", breakeven: "უზარალობის წერტილი", perday: "დღეში", bycat: "კატეგორიების მიხედვით", export: "CSV ექსპორტი", vatin: "შესყიდვების დღგ", vatpay: "დღგ გადასახდელი",
    bizname: "ობიექტის სახელი", currency: "ვალუტა", vatrate: "დღგ %", targetfc: "სამიზნე food cost %", language: "ენა", data: "მონაცემები", exportjson: "სარეზერვო ასლი (JSON)", importjson: "აღდგენა ფაილიდან", resetdemo: "სადემო მონაცემები", startempty: "ცარიელი დაწყება", confirm_empty: "ახლანდელი მონაცემები წაიშლება. გავაგრძელოთ?", saved: "შენახულია", storage_note: "მონაცემები ინახება ამ ბრაუზერში. რეგულარულად გააკეთე სარეზერვო ასლი. რამდენიმე მოწყობილობაზე ერთდროული მუშაობისთვის საჭიროა სერვერული ვერსია.",
    myorders: "დღევანდელი შეკვეთები", time: "დრო", items: "პოზიციები", nosales: "დღეს ჯერ გაყიდვა არ არის", deducted: "მარაგი ჩამოიჭრა", stockupd: "მარაგი განახლდა", avgcost_upd: "საშუალო ფასი გადაითვალა", sub_dash: "ყველაფერი, რაც ობიექტზე ხდება", sub_pos: "შეკვეთის მიღება და გადახდა", sub_menu: "თითოეული პროდუქტის რეალური ღირებულება და მარჟა", sub_stock: "ინგრედიენტები, ფასები და ნაშთები", sub_pur: "მომწოდებლების ინვოისები — ზრდის მარაგს და აახლებს ფასს", sub_waste: "დანაკარგების აღრიცხვა", sub_exp: "იჯარა, ხელფასი და სხვა ფიქსირებული ხარჯები", sub_rep: "შემოსავალი, ხარჯი, დღგ და მოგება პერიოდისთვის", sub_set: "ობიექტი, დღგ, ვალუტა და მონაცემები", sub_shift: "დღევანდელი გაყიდვები და სალარო", reorder: "შეკვეთა", onlylow: "მხოლოდ იწურება", noresults: "ვერაფერი მოიძებნა", total_pur: "შესყიდვები", wastes_total: "ჩამოწერა", exp_total: "ყოველთვიური ფიქსირებული ხარჯი", inuse: "გამოიყენება რეცეპტებში — ჯერ რეცეპტიდან ამოიღე", sure: "დარწმუნებული ხარ?", price_gt0: "თანხა უნდა იყოს 0-ზე მეტი", required: "შეავსე ველები", target_hit: "სამიზნეშია", target_miss: "სამიზნეზე მაღალია", team: "გუნდი", sub_team: "თანამშრომლები, როლები და წვდომა", signin: "შესვლა", signup: "რესტორნის ანგარიშის შექმნა", email: "ელფოსტა", password: "პაროლი", yourname: "შენი სახელი", restname: "ობიექტის სახელი", startdemo: "დავიწყო სადემო მონაცემებით (მერე შეგიძლია წაშალო)", nouser: "ჯერ ანგარიში არ გაქვს?", haveuser: "უკვე გაქვს ანგარიში?", trydemo: "ან ნახე სადემო ვერსია (მხოლოდ ამ ბრაუზერში)", signout: "გასვლა", synced: "სინქრონიზებულია", offline: "კავშირი არ არის", e_bad_login: "ელფოსტა ან პაროლი არასწორია", e_email_taken: "ეს ელფოსტა უკვე დარეგისტრირებულია", e_weak_password: "პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს", e_too_many: "ძალიან ბევრი მცდელობა — სცადე მოგვიანებით", e_locked: "ანგარიში დროებით დაიბლოკა 15 წუთით", e_fields: "შეავსე ყველა ველი სწორად", e_forbidden: "ამ როლს ეს მოქმედება არ აქვს", e_net: "სერვერთან კავშირი ვერ დამყარდა", e_server: "სერვერის შეცდომა", adduser: "+ თანამშრომლის დამატება", temppass: "დროებითი პაროლი", resetpass: "პაროლის შეცვლა", deactivate: "გათიშვა", activate: "ჩართვა", you: "შენ", changepass: "პაროლის შეცვლა", oldpass: "ახლანდელი პაროლი", newpass: "ახალი პაროლი", account: "ანგარიში", cloudnote: "მონაცემები ინახება დაცულ სერვერზე (Cloudflare, ევროპა) და სინქრონიზდება ყველა მოწყობილობაზე.", localmode: "სადემო რეჟიმი · მხოლოდ ეს ბრაუზერი", gocloud: "ნამდვილი ანგარიშის შექმნა", loading: "იტვირთება…", importing: "მონაცემების ატვირთვა…", inactive: "გათიშულია", role: "როლი", demo_short: "დემო", demo_btn: "Demo — ნახე რეგისტრაციის გარეშე", demo_sub: "სამივე როლი ერთ ღილაკში: მფლობელი (ადმინი), მენეჯერი და მოლარე. სადემო მონაცემები, მხოლოდ ამ ბრაუზერში.", or_acc: "ან შედი ანგარიშით", demo_acc: "ანგარიშის შექმნა", demo_bar: "DEMO", demo_view: "ნახე როგორც:", demo_reset: "თავიდან", demo_exit: "გასვლა", r_owner_d: "ყველაფერი: ფინანსები, ანგარიშები, გუნდი", r_manager_d: "მენიუ, საწყობი, შესყიდვები", r_cashier_d: "მხოლოდ სალარო და ცვლა", off_saved: "ინტერნეტი არ არის — გაყიდვა შენახულია და ავტომატურად გაიგზავნება", queued: "ელოდება გაგზავნას", sent_n: "გაიგზავნა ოფლაინ გაყიდვა", off_boot: "ოფლაინ რეჟიმი — ბოლო შენახული მონაცემები. სალარო მუშაობს, გაყიდვები გაიგზავნება კავშირის დაბრუნებისას.", needs_net: "ამ მოქმედებას ინტერნეტი სჭირდება. სალარო ოფლაინაც მუშაობს.", pend_out: "ოფლაინ გაყიდვები ჯერ არ გაგზავნილა. გასვლის შემდეგ ისინი ამ მოწყობილობაზე დარჩება და გაიგზავნება, როცა იგივე ადამიანი ისევ შევა. გავიდე?", off_tag: "ოფლაინ", q_err: "სერვერმა ვერ მიიღო", sendnow: "ახლავე გაგზავნა", left: "დარჩა", drawer: "სალაროში უნდა იყოს", incl: "შედის", use: "გამოყენება", days: "დღე", current: "ახლანდელი" },
  en: { send_code: "Send code", code_title: "Enter the code", code_sent: "We sent a 6-digit code to:", code_note: "The code works for 10 minutes. If you don't see it, check spam / junk.", resend: "Resend", resend_in: "Resend in {s}s", change_email: "Use another email", code_how: "No password needed — a one-time code is emailed to you.", e_bad_code: "Wrong or expired code", e_no_account: "No account with this email", e_email_failed: "We couldn't send an email to this address. Try again later or contact us.", e_wait: "Ask for a new code in 1 minute", teamnote: "Add the staff member's name and email. They sign in with a one-time code sent to that email — no password. Cashiers see only the till, managers see operations, finance is owner-only.", acc_note: "Sign-in uses a one-time code sent to this email.", madeby: "Built by", dash: "Dashboard", pos: "Point of sale", menu: "Menu & recipes", stock: "Inventory", purchases: "Purchases", waste: "Waste", expenses: "Expenses", reports: "Profit & loss", settings: "Settings", shift: "My shift",
    g_ops: "Operations", g_money: "Finance", g_sys: "System", owner: "Owner", manager: "Manager", cashier: "Cashier",
    today: "Today", d7: "7 days", d30: "30 days", month: "This month", lastmonth: "Last month",
    revenue: "Revenue", orders: "Orders", avgcheck: "Average check", foodcost: "Food cost", grossm: "Gross margin", netprofit: "Net profit",
    salescost: "Sales and cost of goods", byday: "by day", cost: "Cost", sales: "Sales", topitems: "Best sellers", qty: "Qty", margin: "Margin", lowstock: "Running low", allgood: "All stock levels are fine", order: "Order", hours: "Busy hours", hours_s: "Orders · weekday × hour", eng: "Menu engineering", eng_s: "Popularity × margin · last 30 days",
    stars: "Stars", stars_s: "Popular and profitable — keep them", plow: "Plowhorses", plow_s: "Popular, low margin — raise price or cut cost", puzz: "Puzzles", puzz_s: "Profitable but rarely sold — promote them", dogs: "Dogs", dogs_s: "Neither popular nor profitable — remove or rework",
    paysplit: "Payment methods", cash: "Cash", card: "Card", cats: "Categories", all: "All", cart: "Order", empty_cart: "Pick products", subtotal: "Subtotal", discount: "Discount", vat: "VAT", total: "Total", pay_cash: "Cash", pay_card: "Card", clear: "Clear", paid: "Paid", receipt: "Receipt", print: "Print", close: "Close", thanks: "Thank you!",
    item: "Item", category: "Category", price: "Price", fcp: "Food cost %", sold30: "Sold 30d", newitem: "+ New item", search: "Search", recipe: "Recipe", ingredient: "Ingredient", addline: "+ Ingredient", addsub: "+ Menu item (combo)", pack: "Packaging", portioncost: "Portion cost", netprice: "Price excl. VAT", suggested: "Suggested price", target: "Target", save: "Save", del: "Delete", cancel: "Cancel", name: "Name", emoji: "Icon", active: "Active on menu",
    breakdown: "Cost breakdown", unit: "Unit", unitcost: "Price/unit", wastepct: "Waste %", effcost: "True cost", instock: "In stock", value: "Value", minst: "Min", supplier: "Supplier", status: "Status", ok: "OK", low: "Low", out: "Out", newing: "+ New ingredient", receive: "Receive", writeoff: "Write off", stockvalue: "Stock value", stocktake: "Stocktake", counted: "Counted", variance: "Variance", apply: "Apply",
    newpurchase: "+ New purchase", date: "Date", lines: "Lines", amount: "Amount", invoice: "Invoice", linetotal: "Total", reason: "Reason", r_spoil: "Spoiled", r_drop: "Spilled / dropped", r_staff: "Staff meal", r_expired: "Expired", r_other: "Other", newexpense: "+ New expense", e_rent: "Rent", e_salary: "Salaries", e_util: "Utilities", e_mkt: "Marketing", e_soft: "Software", e_other: "Other", monthly: "Monthly", once: "One-off", period: "Frequency",
    pl: "Profit & loss statement", grossrev: "Revenue (incl. VAT)", vatout: "VAT on sales", netrev: "Net revenue", cogs: "Cost of goods (from recipes)", wastec: "Waste", grossp: "Gross profit", opex: "Operating expenses", breakeven: "Break-even", perday: "per day", bycat: "By category", export: "Export CSV", vatin: "VAT on purchases", vatpay: "VAT payable",
    bizname: "Business name", currency: "Currency", vatrate: "VAT %", targetfc: "Target food cost %", language: "Language", data: "Data", exportjson: "Backup (JSON)", importjson: "Restore from file", resetdemo: "Demo data", startempty: "Start empty", confirm_empty: "Current data will be erased. Continue?", saved: "Saved", storage_note: "Data is stored in this browser. Make regular backups. Working on several devices at once needs the server version.",
    myorders: "Today's orders", time: "Time", items: "Items", nosales: "No sales yet today", deducted: "Stock deducted", stockupd: "Stock updated", avgcost_upd: "Average cost recalculated", sub_dash: "Everything happening at the restaurant", sub_pos: "Take orders and payments", sub_menu: "True cost and margin of every item", sub_stock: "Ingredients, prices and stock levels", sub_pur: "Supplier invoices — add stock and update prices", sub_waste: "Track losses", sub_exp: "Rent, salaries and other fixed costs", sub_rep: "Revenue, costs, VAT and profit for a period", sub_set: "Business, VAT, currency and data", sub_shift: "Today's sales and cash drawer", reorder: "Reorder", onlylow: "Low only", noresults: "Nothing found", total_pur: "Purchases", wastes_total: "Waste", exp_total: "Monthly fixed costs", inuse: "Used in recipes — remove it from them first", sure: "Are you sure?", price_gt0: "Amount must be above 0", required: "Fill in the fields", target_hit: "on target", target_miss: "above target", team: "Team", sub_team: "Staff, roles and access", signin: "Sign in", signup: "Create a restaurant account", email: "Email", password: "Password", yourname: "Your name", restname: "Restaurant name", startdemo: "Start with demo data (you can erase it later)", nouser: "No account yet?", haveuser: "Already have an account?", trydemo: "or try the demo (this browser only)", signout: "Sign out", synced: "Synced", offline: "Offline", e_bad_login: "Wrong email or password", e_email_taken: "This email is already registered", e_weak_password: "Password must be at least 8 characters", e_too_many: "Too many attempts — try again later", e_locked: "Account locked for 15 minutes", e_fields: "Fill in every field correctly", e_forbidden: "This role can't do that", e_net: "Can't reach the server", e_server: "Server error", adduser: "+ Add staff member", temppass: "Temporary password", resetpass: "Reset password", deactivate: "Disable", activate: "Enable", you: "you", changepass: "Change password", oldpass: "Current password", newpass: "New password", account: "Account", cloudnote: "Data is stored on a secure server (Cloudflare, Europe) and syncs across every device.", localmode: "Demo mode · this browser only", gocloud: "Create a real account", loading: "Loading…", importing: "Uploading data…", inactive: "disabled", role: "Role", demo_short: "demo", demo_btn: "Demo — see it without signing up", demo_sub: "All three roles in one button: owner (admin), manager and cashier. Sample data, this browser only.", or_acc: "or sign in with an account", demo_acc: "Sign up", demo_bar: "DEMO", demo_view: "View as:", demo_reset: "Reset", demo_exit: "Exit", r_owner_d: "Everything: finance, reports, team", r_manager_d: "Menu, inventory, purchases", r_cashier_d: "Till and shift only", off_saved: "No internet — sale saved, it will be sent automatically", queued: "waiting to send", sent_n: "Offline sales sent", off_boot: "Offline mode — last saved data. The till works; sales are sent when the connection returns.", needs_net: "This needs an internet connection. The till works offline.", pend_out: "Some offline sales have not been sent yet. They stay on this device and are sent when the same person signs in again. Sign out?", off_tag: "offline", q_err: "server rejected", sendnow: "Send now", left: "left", drawer: "should be in the drawer", incl: "incl.", use: "Use", days: "days", current: "current" },
};
T.fr = {"madeby": "Conçu par", "dash": "Tableau de bord", "pos": "Caisse", "menu": "Menu et recettes", "stock": "Stock", "purchases": "Achats", "waste": "Pertes", "expenses": "Charges", "reports": "Résultat", "settings": "Paramètres", "shift": "Mon service", "g_ops": "Opérations", "g_money": "Finances", "g_sys": "Système", "owner": "Gérant", "manager": "Manager", "cashier": "Caissier", "today": "Aujourd'hui", "d7": "7 jours", "d30": "30 jours", "month": "Ce mois", "lastmonth": "Mois dernier", "revenue": "Chiffre d'affaires", "orders": "Commandes", "avgcheck": "Ticket moyen", "foodcost": "Food cost", "grossm": "Marge brute", "netprofit": "Résultat net", "salescost": "Ventes et coût des ventes", "byday": "par jour", "cost": "Coût", "sales": "Ventes", "topitems": "Meilleures ventes", "qty": "Qté", "margin": "Marge", "lowstock": "Stock bas", "allgood": "Tous les stocks sont suffisants", "order": "Commande", "hours": "Affluence", "hours_s": "Commandes · jour × heure", "eng": "Menu engineering", "eng_s": "Popularité × marge · 30 derniers jours", "stars": "Stars", "stars_s": "Populaires et rentables — à garder", "plow": "Chevaux de labour", "plow_s": "Populaires, marge faible — augmentez le prix ou baissez le coût", "puzz": "Énigmes", "puzz_s": "Rentables mais peu vendus — mettez-les en avant", "dogs": "Poids morts", "dogs_s": "Ni populaires ni rentables — à retirer ou retravailler", "paysplit": "Moyens de paiement", "cash": "Espèces", "card": "Carte", "cats": "Catégories", "all": "Tout", "cart": "Commande", "empty_cart": "Choisissez des produits", "subtotal": "Sous-total", "discount": "Remise", "vat": "TVA", "total": "Total", "pay_cash": "Espèces", "pay_card": "Carte", "clear": "Vider", "paid": "Payé", "receipt": "Ticket", "print": "Imprimer", "close": "Fermer", "thanks": "Merci !", "item": "Produit", "category": "Catégorie", "price": "Prix", "fcp": "Food cost %", "sold30": "Vendus 30 j", "newitem": "+ Nouveau produit", "search": "Rechercher", "recipe": "Recette", "ingredient": "Ingrédient", "addline": "+ Ingrédient", "addsub": "+ Produit du menu (formule)", "pack": "Emballage", "portioncost": "Coût de la portion", "netprice": "Prix HT", "suggested": "Prix conseillé", "target": "Objectif", "save": "Enregistrer", "del": "Supprimer", "cancel": "Annuler", "name": "Nom", "emoji": "Icône", "active": "Actif au menu", "breakdown": "Décomposition du coût", "unit": "Unité", "unitcost": "Prix/unité", "wastepct": "Perte %", "effcost": "Coût réel", "instock": "En stock", "value": "Valeur", "minst": "Min", "supplier": "Fournisseur", "status": "Statut", "ok": "OK", "low": "Bas", "out": "Épuisé", "newing": "+ Nouvel ingrédient", "receive": "Réception", "writeoff": "Perte", "stockvalue": "Valeur du stock", "stocktake": "Inventaire", "counted": "Compté", "variance": "Écart", "apply": "Valider", "newpurchase": "+ Nouvel achat", "date": "Date", "lines": "Lignes", "amount": "Montant", "invoice": "Facture", "linetotal": "Total", "reason": "Motif", "r_spoil": "Abîmé", "r_drop": "Renversé / tombé", "r_staff": "Repas du personnel", "r_expired": "Périmé", "r_other": "Autre", "newexpense": "+ Nouvelle charge", "e_rent": "Loyer", "e_salary": "Salaires", "e_util": "Énergie et eau", "e_mkt": "Marketing", "e_soft": "Logiciels", "e_other": "Autre", "monthly": "Mensuelle", "once": "Ponctuelle", "period": "Fréquence", "pl": "Compte de résultat", "grossrev": "Chiffre d'affaires TTC", "vatout": "TVA collectée", "netrev": "Chiffre d'affaires HT", "cogs": "Coût des ventes (recettes)", "wastec": "Pertes", "grossp": "Marge brute", "opex": "Charges d'exploitation", "breakeven": "Seuil de rentabilité", "perday": "par jour", "bycat": "Par catégorie", "export": "Export CSV", "vatin": "TVA déductible", "vatpay": "TVA à payer", "bizname": "Nom de l'établissement", "currency": "Devise", "vatrate": "TVA %", "targetfc": "Food cost cible %", "language": "Langue", "data": "Données", "exportjson": "Sauvegarde (JSON)", "importjson": "Restaurer un fichier", "resetdemo": "Données de démo", "startempty": "Repartir de zéro", "confirm_empty": "Les données actuelles seront effacées. Continuer ?", "saved": "Enregistré", "storage_note": "Les données sont stockées dans ce navigateur. Faites des sauvegardes régulières.", "myorders": "Commandes du jour", "time": "Heure", "items": "Articles", "nosales": "Aucune vente aujourd'hui", "deducted": "Stock déduit", "stockupd": "Stock mis à jour", "avgcost_upd": "Coût moyen recalculé", "sub_dash": "Tout ce qui se passe au restaurant", "sub_pos": "Prise de commande et encaissement", "sub_menu": "Coût réel et marge de chaque produit", "sub_stock": "Ingrédients, prix et niveaux de stock", "sub_pur": "Factures fournisseurs — ajoutent du stock et mettent les prix à jour", "sub_waste": "Suivi des pertes", "sub_exp": "Loyer, salaires et autres charges fixes", "sub_rep": "Chiffre d'affaires, coûts, TVA et résultat sur une période", "sub_set": "Établissement, TVA, devise et données", "sub_shift": "Ventes du jour et caisse", "reorder": "Commander", "onlylow": "Stock bas uniquement", "noresults": "Aucun résultat", "total_pur": "Achats", "wastes_total": "Pertes", "exp_total": "Charges fixes mensuelles", "inuse": "Utilisé dans des recettes — retirez-le d'abord", "sure": "Vous êtes sûr ?", "price_gt0": "Le montant doit être supérieur à 0", "required": "Remplissez les champs", "target_hit": "dans l'objectif", "target_miss": "au-dessus de l'objectif", "team": "Équipe", "sub_team": "Employés, rôles et accès", "signin": "Se connecter", "signup": "Créer un compte restaurant", "email": "E-mail", "password": "Mot de passe", "yourname": "Votre nom", "restname": "Nom du restaurant", "startdemo": "Commencer avec des données de démo (effaçables ensuite)", "nouser": "Pas encore de compte ?", "haveuser": "Vous avez déjà un compte ?", "trydemo": "ou essayez la démo (ce navigateur uniquement)", "signout": "Déconnexion", "synced": "Synchronisé", "offline": "Hors ligne", "e_too_many": "Trop de tentatives — réessayez plus tard", "e_fields": "Remplissez correctement tous les champs", "e_forbidden": "Ce rôle ne peut pas faire cela", "e_net": "Serveur injoignable", "e_server": "Erreur du serveur", "e_email_taken": "Cet e-mail est déjà enregistré", "adduser": "+ Ajouter un employé", "deactivate": "Désactiver", "activate": "Activer", "you": "vous", "account": "Compte", "cloudnote": "Les données sont stockées sur un serveur sécurisé (Cloudflare, Europe) et synchronisées sur tous les appareils.", "localmode": "Mode démo · ce navigateur uniquement", "gocloud": "Créer un vrai compte", "loading": "Chargement…", "importing": "Envoi des données…", "inactive": "désactivé", "role": "Rôle", "demo_short": "démo", "demo_btn": "Démo — sans inscription", "demo_sub": "Les trois rôles en un bouton : gérant (admin), manager et caissier. Données d'exemple, dans ce navigateur uniquement.", "or_acc": "ou connectez-vous avec un compte", "demo_acc": "Créer un compte", "demo_bar": "DÉMO", "demo_view": "Voir en tant que :", "demo_reset": "Réinitialiser", "demo_exit": "Quitter", "r_owner_d": "Tout : finances, rapports, équipe", "r_manager_d": "Menu, stock, achats", "r_cashier_d": "Caisse et service uniquement", "off_saved": "Pas d'internet — vente enregistrée, elle sera envoyée automatiquement", "queued": "en attente d'envoi", "sent_n": "Ventes hors ligne envoyées", "off_boot": "Mode hors ligne — dernières données enregistrées. La caisse fonctionne ; les ventes partiront au retour de la connexion.", "needs_net": "Cette action nécessite internet. La caisse fonctionne hors ligne.", "pend_out": "Des ventes hors ligne n'ont pas encore été envoyées. Elles restent sur cet appareil et partiront quand la même personne se reconnectera. Se déconnecter ?", "off_tag": "hors ligne", "q_err": "refusée par le serveur", "sendnow": "Envoyer maintenant", "left": "restants", "drawer": "doit être en caisse", "incl": "incl.", "use": "Utiliser", "days": "jours", "current": "actuel", "send_code": "Recevoir le code", "code_title": "Saisissez le code", "code_sent": "Nous avons envoyé un code à 6 chiffres à :", "code_note": "Le code est valable 10 minutes. Si vous ne le voyez pas, vérifiez vos spams.", "resend": "Renvoyer", "resend_in": "Renvoyer dans {s} s", "change_email": "Changer d'e-mail", "code_how": "Aucun mot de passe — un code à usage unique vous est envoyé par e-mail.", "e_bad_code": "Code incorrect ou expiré", "e_no_account": "Aucun compte avec cet e-mail", "e_email_failed": "Impossible d'envoyer un e-mail à cette adresse. Réessayez plus tard ou contactez-nous.", "e_wait": "Demandez un nouveau code dans 1 minute", "teamnote": "Ajoutez le nom et l'e-mail de l'employé. Il se connecte avec un code envoyé à cet e-mail — sans mot de passe. Les caissiers voient uniquement la caisse, les managers les opérations, les finances sont réservées au gérant.", "acc_note": "La connexion se fait avec un code à usage unique envoyé à cet e-mail."};
let LANG = localStorage.getItem("ghostdesk-food-v1-lang") || ((navigator.language || "").startsWith("fr") ? "fr" : (navigator.language || "").startsWith("ka") ? "ka" : "en");
if (!["en", "fr", "ka"].includes(LANG)) LANG = "en";
const L = (ka, en, fr) => LANG === "ka" ? ka : LANG === "fr" ? (fr ?? en) : en;
const t = k => (T[LANG] && T[LANG][k]) ?? T.en[k] ?? k;

Object.assign(T.en, { kds: "Kitchen", sub_kds: "Live tickets from the till, oldest first", sub_orders: "Every sale, refunds and kitchen status", g_stock: "Menu & stock",
  st_new: "New", st_prep: "Preparing", st_ready: "Ready", st_done: "Served", k_start: "Start", k_ready: "Ready", k_serve: "Served", t_here: "Dine in", t_away: "Takeaway", t_deliv: "Delivery",
  table: "Table", note: "Note", void: "Refund", voided: "Refunded", void_reason: "Reason", void_confirm: "The sale stays in history marked as refunded, leaves the reports, and its ingredients go back to stock.",
  v_mistake: "Entered by mistake", v_return: "Customer return", v_quality: "Quality issue", v_other: "Other", zreport: "Z-report", z_title: "End-of-day report", z_refunds: "Refunds", z_disc: "Discounts",
  activity: "Activity log", activity_s: "Refunds, price changes, team and settings", act_void: "Refund", act_price: "Price change", act_item_new: "New item", act_delete: "Deleted", act_settings: "Settings",
  act_user_add: "Staff added", act_user_edit: "Staff changed", act_user_del: "Staff removed", act_import: "Data import", logout_all: "Sign out on all devices", logout_all_d: "Ends every session of this account, on every device.",
  jump: "Search pages, items, ingredients…", kopen: "open tickets", knone: "No open tickets. New sales from the till appear here.", reorder_d: "Reorder draft", all_orders: "All", refunds: "Refunds", e_already: "Already refunded",
  kitchen_note: "Kitchen sees", sound: "Sound" });
Object.assign(T.fr, { kds: "Cuisine", sub_kds: "Tickets en direct depuis la caisse, du plus ancien au plus récent", sub_orders: "Toutes les ventes, remboursements et statut cuisine", g_stock: "Menu et stock",
  st_new: "Nouveau", st_prep: "En préparation", st_ready: "Prêt", st_done: "Servi", k_start: "Lancer", k_ready: "Prêt", k_serve: "Servi", t_here: "Sur place", t_away: "À emporter", t_deliv: "Livraison",
  table: "Table", note: "Note", void: "Rembourser", voided: "Remboursé", void_reason: "Motif", void_confirm: "La vente reste dans l'historique comme remboursée, sort des rapports et ses ingrédients reviennent en stock.",
  v_mistake: "Saisie par erreur", v_return: "Retour client", v_quality: "Problème de qualité", v_other: "Autre", zreport: "Rapport Z", z_title: "Rapport de fin de journée", z_refunds: "Remboursements", z_disc: "Remises",
  activity: "Journal d'activité", activity_s: "Remboursements, changements de prix, équipe et paramètres", act_void: "Remboursement", act_price: "Changement de prix", act_item_new: "Nouveau produit", act_delete: "Supprimé", act_settings: "Paramètres",
  act_user_add: "Employé ajouté", act_user_edit: "Employé modifié", act_user_del: "Employé retiré", act_import: "Import de données", logout_all: "Se déconnecter partout", logout_all_d: "Ferme toutes les sessions de ce compte, sur tous les appareils.",
  jump: "Rechercher pages, produits, ingrédients…", kopen: "tickets ouverts", knone: "Aucun ticket ouvert. Les nouvelles ventes de la caisse apparaissent ici.", reorder_d: "Brouillon de commande", all_orders: "Tout", refunds: "Remboursements", e_already: "Déjà remboursé",
  kitchen_note: "Pour la cuisine", sound: "Son" });
Object.assign(T.ka, { kds: "სამზარეულო", sub_kds: "შეკვეთები სალაროდან პირდაპირ, ჯერ ძველი", sub_orders: "ყველა გაყიდვა, დაბრუნება და სამზარეულოს სტატუსი", g_stock: "მენიუ და საწყობი",
  st_new: "ახალი", st_prep: "მზადდება", st_ready: "მზადაა", st_done: "გაცემული", k_start: "დაწყება", k_ready: "მზადაა", k_serve: "გაცემა", t_here: "ადგილზე", t_away: "წასაღები", t_deliv: "მიტანა",
  table: "მაგიდა", note: "შენიშვნა", void: "დაბრუნება", voided: "დაბრუნებული", void_reason: "მიზეზი", void_confirm: "გაყიდვა ისტორიაში დარჩება როგორც დაბრუნებული, ანგარიშებიდან ამოვა და ინგრედიენტები საწყობში დაბრუნდება.",
  v_mistake: "შეცდომით გატარდა", v_return: "კლიენტმა დააბრუნა", v_quality: "ხარისხის პრობლემა", v_other: "სხვა", zreport: "Z-ანგარიში", z_title: "დღის დახურვის ანგარიში", z_refunds: "დაბრუნებები", z_disc: "ფასდაკლებები",
  activity: "ქმედებების ჟურნალი", activity_s: "დაბრუნებები, ფასის ცვლილება, გუნდი და პარამეტრები", act_void: "დაბრუნება", act_price: "ფასის ცვლილება", act_item_new: "ახალი პროდუქტი", act_delete: "წაიშალა", act_settings: "პარამეტრები",
  act_user_add: "თანამშრომელი დაემატა", act_user_edit: "თანამშრომელი შეიცვალა", act_user_del: "თანამშრომელი წაიშალა", act_import: "მონაცემების იმპორტი", logout_all: "ყველა მოწყობილობიდან გასვლა", logout_all_d: "დახურავს ამ ანგარიშის ყველა სესიას ყველა მოწყობილობაზე.",
  jump: "მოძებნე გვერდი, პროდუქტი, ინგრედიენტი…", kopen: "ღია შეკვეთა", knone: "ღია შეკვეთა არ არის. სალაროს ახალი გაყიდვები აქ გამოჩნდება.", reorder_d: "შეკვეთის მონახაზი", all_orders: "ყველა", refunds: "დაბრუნებები", e_already: "უკვე დაბრუნებულია",
  kitchen_note: "სამზარეულოსთვის", sound: "ხმა" });

/* ============ state ============ */
const KEY = "ghostdesk-food-v1";
let S;
const CUR = { GEL: "₾", EUR: "€", USD: "$" };
const loc = () => LANG === "ka" ? "ka-GE" : LANG === "fr" ? "fr-FR" : "en-US";
const money = (n, d = 2) => { const v = (Math.round(n * 100) / 100).toLocaleString(loc(), { minimumFractionDigits: d, maximumFractionDigits: d }); return S.cfg.cur === "GEL" ? `${v} ₾` : LANG === "fr" ? `${v} ${CUR[S.cfg.cur]}` : `${CUR[S.cfg.cur]}${v}`; };
const fmt = (n, d = 0) => (+n).toLocaleString(loc(), { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n, d = 1) => (isFinite(n) ? fmt(n * 100, d) : "–") + "%";
let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Storage full — export a backup", "var(--red)"); } }, 120); };

/* ============ cloud ============ */
const API = (location.hostname === "localhost" && localStorage.getItem("ghostdesk-api")) || "https://ghostdesk-api.midnightghost.workers.dev", TOKK = KEY + "-token", MODEK = KEY + "-mode";
let CLOUD = false, ME = null, lastSync = 0, syncTimer = null;
const errMsg = e => T[LANG]["e_" + e.code] || T.en["e_" + e.code] || t("e_server");
async function api(path, method = "GET", body) {
  let r; const tok = localStorage.getItem(TOKK);
  const ac = new AbortController(), to = setTimeout(() => ac.abort(), path.startsWith("/import") ? 60000 : 9000);
  try { r = await fetch(API + path, { method, signal: ac.signal, headers: { "Content-Type": "application/json", ...(tok ? { Authorization: "Bearer " + tok } : {}) }, body: body ? JSON.stringify(body) : undefined }); }
  catch (_) { setOnline(false); throw Object.assign(new Error("net"), { code: "net" }); }
  finally { clearTimeout(to); }
  let j = {}; try { j = await r.json(); } catch (_) {}
  if (r.status === 401 && CLOUD && !path.startsWith("/auth/")) { signOut(true); }
  if (!r.ok) throw Object.assign(new Error(j.error || "server"), { code: j.error || "server", status: r.status });
  setOnline(true); return j;
}
const COLL = { ing: "ings", item: "items", cat: "cats", purchase: "purchases", waste: "wastes", expense: "expenses", log: "logs" };
const IDR = /^[\w-]{1,40}$/, idv = v => typeof v === "string" && IDR.test(v), DR = /^\d{4}-\d{2}-\d{2}$/, OT = ["here", "away", "deliv"], OS = ["new", "prep", "ready", "done"];
const N = (v, a = -1e9, b = 1e9) => { const n = +v; return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : 0; };
const S2 = (v, m = 200) => typeof v === "string" ? v.slice(0, m) : "";
const NM = n => ({ ka: S2(n?.ka, 80), en: S2(n?.en, 80), fr: S2(n?.fr, 80) });
const ECATS = ["e_rent", "e_salary", "e_util", "e_mkt", "e_soft", "e_other"], RSN = ["r_spoil", "r_drop", "r_expired", "r_staff", "r_other", "variance"];
function cleanEnt(type, j) {
  if (!j || typeof j !== "object") return null; const id = IDR.test(String(j.id)) ? String(j.id) : null; if (!id) return null;
  const dt = v => DR.test(v) ? v : ds(new Date());
  switch (type) {
    case "ing": return { id, name: NM(j.name), unit: ["kg", "l", "pcs"].includes(j.unit) ? j.unit : "kg", cost: N(j.cost, 0), waste: N(j.waste, 0, 90), stock: N(j.stock), min: N(j.min, 0), sup: S2(j.sup, 80) };
    case "item": return { id, cat: idv(j.cat) ? j.cat : "", em: "", name: NM(j.name), price: N(j.price, 0), pack: N(j.pack, 0), active: j.active !== false,
      recipe: (Array.isArray(j.recipe) ? j.recipe : []).map(l => l && idv(l.item) ? { item: l.item, qty: N(l.qty, 0) } : l && idv(l.ing) ? { ing: l.ing, qty: N(l.qty, 0) } : null).filter(Boolean) };
    case "cat": return { id, em: "", name: NM(j.name) };
    case "expense": return { id, name: S2(j.name, 80), cat: ECATS.includes(j.cat) ? j.cat : "e_other", amount: N(j.amount, 0), period: j.period === "once" ? "once" : "monthly", date: dt(j.date) };
    case "purchase": return { id, date: dt(j.date), sup: S2(j.sup, 80), inv: S2(j.inv, 60), lines: (Array.isArray(j.lines) ? j.lines : []).filter(l => l && idv(l.ing)).map(l => ({ ing: l.ing, qty: N(l.qty, 0), total: N(l.total, 0) })) };
    case "waste": return { id, date: dt(j.date), ing: idv(j.ing) ? j.ing : "", qty: N(j.qty, 0), reason: RSN.includes(j.reason) ? j.reason : "r_other", cost: N(j.cost, 0) };
    case "log": return { id, t: N(j.t, 0, 1e14), by: S2(j.by, 80), role: ["owner", "manager", "cashier"].includes(j.role) ? j.role : "", act: S2(j.act, 40).replace(/\W/g, ""), d: S2(j.d, 200) };
  }
  return null;
}
function cleanOrd(o) {
  if (!o || typeof o !== "object") return null; const id = Number.isInteger(o.id) ? o.id : /^L\d{1,9}$/.test(o.id) ? o.id : null; if (id === null) return null;
  const x = { id, t: N(o.t, 0, 1e14), pay: o.pay === "cash" ? "cash" : "card", disc: N(o.disc, 0, 50), by: S2(o.by, 80), type: OT.includes(o.type) ? o.type : "here", st: OS.includes(o.st) ? o.st : "done",
    lines: (Array.isArray(o.lines) ? o.lines : []).filter(l => Array.isArray(l) && idv(l[0])).map(([i, q, p, c]) => [i, N(q, 0, 999), N(p, 0), N(c, 0)]) };
  if (o.table) x.table = S2(o.table, 12); if (o.note) x.note = S2(o.note, 160); if (typeof o.cid === "string" && /^[\w-]{6,40}$/.test(o.cid)) x.cid = o.cid;
  if (o.pending) x.pending = true; if (o.offline) x.offline = 1; if (o.void && typeof o.void === "object") x.void = { by: S2(o.void.by, 80), t: N(o.void.t, 0, 1e14), reason: S2(o.void.reason, 120) };
  return x;
}
function cleanState(st) {
  for (const [type, k] of Object.entries(COLL)) st[k] = (Array.isArray(st[k]) ? st[k] : []).map(j => cleanEnt(type, j)).filter(Boolean);
  st.orders = (Array.isArray(st.orders) ? st.orders : []).map(cleanOrd).filter(Boolean);
  const c = st.cfg || {}; st.cfg = { name: S2(c.name, 80) || "Ghostdesk", cur: ["EUR", "USD", "GEL"].includes(c.cur) ? c.cur : "EUR", vat: N(c.vat, 0, 40), target: N(c.target, 5, 80) || 33, lang: c.lang };
  st.counter = N(st.counter, 1, 1e9) || 1001; st.v = 1; return st;
}
function merge(ch) {
  if (!ch) return;
  let PN = null;
  for (const e of ch.ents || []) { const arr = S[COLL[e.type]]; if (!arr) continue; if (!e.deleted) { e.json = cleanEnt(e.type, e.json); if (!e.json) continue; }
    if (CLOUD && e.type === "ing" && !e.deleted && e.json) { PN ||= pendingNeeds(); if (PN[e.id]) e.json.stock = r3(e.json.stock - PN[e.id]); }
    const i = arr.findIndex(x => x.id === e.id); if (e.deleted) { if (i >= 0) arr.splice(i, 1); } else if (i >= 0) arr[i] = e.json; else arr.push(e.json); }
  let added = false; for (const o0 of ch.orders || []) { const o = cleanOrd(o0); if (!o) continue; if (o.cid) { const k = S.orders.findIndex(x => x.pending && x.cid === o.cid); if (k >= 0) S.orders.splice(k, 1); }
    const i = S.orders.findIndex(x => x.id === o.id); if (i >= 0) S.orders[i] = o; else { S.orders.push(o); added = true; } }
  if (added) S.orders.sort((a, b) => a.t - b.t);
  if (ch.cfg) S.cfg = cleanState({ cfg: ch.cfg }).cfg; if (ch.counter) S.counter = N(ch.counter, 1, 1e9);
}
function fromState(st) { S = cleanState({ cfg: st.cfg, orders: st.orders, counter: st.counter }); merge({ ents: st.ents }); }
let ONLINE = true;
function setOnline(on) { ONLINE = on; badge(); }
function badge() { const el = $("#sync"); if (!el || !CLOUD) return; const q = queue().length; el.hidden = false; el.classList.toggle("off", !ONLINE || q > 0);
  el.querySelector("span").textContent = (ONLINE ? t("synced") : t("offline")) + (q ? ` · ${q} ${t("queued")}` : ""); }
const QK = () => KEY + "-queue-" + (ME?.id || "x"), CK = () => KEY + "-cache-" + (ME?.id || "x");
function queue() { try { return JSON.parse(localStorage.getItem(QK()) || "[]"); } catch (_) { return []; } }
function setQueue(q) { localStorage.setItem(QK(), JSON.stringify(q)); badge(); }
function pendingNeeds() { const acc = {}; for (const q of queue()) for (const [id, n] of q.lines) { const it = ITEM(id); if (it) needs(it, n, acc); } return acc; }
let cacheT = 0;
function cacheState(force) { if (!CLOUD || !ME) return; const now = Date.now(); if (!force && now - cacheT < 20000) return; cacheT = now;
  try { const cut = now - 62 * DAYMS; localStorage.setItem(CK(), JSON.stringify({ S: { ...S, orders: S.orders.filter(o => o.t >= cut || o.pending) }, ME, lastSync, at: now })); } catch (_) {} }
let flushing = false;
async function flush() {
  if (!CLOUD || flushing) return; const q = queue(); if (!q.length) return; flushing = true; let sent = 0;
  try {
    for (const item of q) {
      try { const r = await api("/orders", "POST", { lines: item.lines, pay: item.pay, disc: item.disc, cid: item.cid, t: item.t, type: item.type, table: item.table, note: item.note });
        setQueue(queue().filter(x => x.cid !== item.cid)); merge({ ents: r.changes?.ents || [], orders: [r.order] }); if (r.counter) S.counter = Math.max(S.counter, r.counter); sent++; }
      catch (e) { if (e.code === "net" || e.status === 401 || e.status >= 500) break; setQueue(queue().map(x => x.cid === item.cid ? { ...x, err: e.code } : x)); }
    }
  } finally { flushing = false; badge(); if (sent) { toast(`${t("sent_n")}: ${sent}`); cacheState(true); const busyUI = $("#drawer").classList.contains("open") || $("#dlg").open; if (!busyUI) rerender(); } }
}
addEventListener("online", () => { flush().then(sync); });
addEventListener("offline", () => setOnline(false));
async function run(local, method, path, body) {
  if (!CLOUD) { local(); save(); return {}; }
  document.body.classList.add("busy");
  try { const r = await api(path, method, body); merge(r.changes); if (r.cfg) S.cfg = { ...r.cfg }; if (r.counter) S.counter = r.counter; return r; }
  catch (e) { toast(e.code === "net" ? t("needs_net") : errMsg(e), "var(--red)"); throw e; }
  finally { document.body.classList.remove("busy"); }
}
async function sync() {
  if (!CLOUD || document.hidden) return;
  if (queue().length) await flush();
  try { const ch = await api("/changes?since=" + lastSync); if (!CLOUD) return; lastSync = ch.now; cacheState();
    const busyUI = $("#drawer").classList.contains("open") || $("#dlg").open || ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName);
    const changed = ch.ents.length || ch.orders.some(o => { const x = S.orders.find(y => y.id === o.id), c = cleanOrd(o); return !x || JSON.stringify(x) !== JSON.stringify(c); }) || ch.cfg; merge(ch); if (changed && !busyUI && page !== "team") rerender(); } catch (_) {}
}
let syncTick = 0;
function startSync() { clearInterval(syncTimer); syncTimer = setInterval(() => { if (page === "kds" || ++syncTick % 2 === 0) sync(); }, 4000); }
document.addEventListener("visibilitychange", () => { if (!document.hidden) sync(); });
async function signOut(expired) {
  if (!expired && queue().length && !confirm(t("pend_out"))) return;
  clearInterval(syncTimer); if (!expired) { try { await api("/auth/logout", "POST"); } catch (_) {} }
  localStorage.removeItem(TOKK); CLOUD = false; ME = null; showAuth("login");
}
async function enterCloud() {
  const st = await api("/state"); ME = st.user; role = ME.role; lastSync = st.now; fromState(st); CLOUD = true; localStorage.setItem(MODEK, "cloud");
  const q = queue(); if (q.length) { const pn = pendingNeeds(); for (const id in pn) { const g = ING(id); if (g) g.stock = r3(g.stock - pn[id]); } }
  $("#authv").hidden = true; startSync(); go(location.hash.slice(1) || (role === "cashier" ? "pos" : "dash")); setOnline(true); cacheState(true); flush();
}
function enterDemo(r = "owner", fresh = false) {
  cart = {}; localStorage.setItem(MODEK, "demo"); CLOUD = false; ME = null; clearInterval(syncTimer);
  if (fresh) { demo(); save(); } else load();
  role = ROLE[r] ? r : "owner"; localStorage.setItem(KEY + "-role", role);
  $("#authv").hidden = true; history.replaceState(null, "", location.pathname + "#" + (role === "cashier" ? "pos" : "dash"));
  go(role === "cashier" ? "pos" : "dash"); scrollTo({ top: 0 });
}
function enterOffline() {
  let c = null; const tok = localStorage.getItem(TOKK); if (!tok) return false;
  for (const k of Object.keys(localStorage)) if (k.startsWith(KEY + "-cache-")) { try { const x = JSON.parse(localStorage.getItem(k)); if (!c || x.at > c.at) c = x; } catch (_) {} }
  if (!c || !c.S || !c.ME) return false;
  ME = c.ME; role = ME.role; S = cleanState(c.S); lastSync = c.lastSync || 0; CLOUD = true;
  const local = queue().map(q => q.cid); S.orders = S.orders.filter(o => !o.pending || local.includes(o.cid));
  $("#authv").hidden = true; startSync(); go(location.hash.slice(1) || (role === "cashier" ? "pos" : "dash")); setOnline(false); toast(t("off_boot"), "var(--amber)");
  return true;
}
// a new cloud account gets only the last 14 days of demo sales: the free database allows about 100k row writes a day
function trimDemo(src) { const from = Date.now() - 14 * DAYMS, d = ds(from); return { ...src, orders: src.orders.filter(o => o.t >= from), wastes: (src.wastes || []).filter(w => w.date >= d), purchases: (src.purchases || []).filter(p => p.date >= d) }; }
async function uploadState(src) {
  const { orders, ...rest } = src;
  await api("/import", "POST", { ...rest, cfg: src.cfg, counter: src.counter });
  for (let i = 0; i < orders.length; i += 2500) await api("/import/orders", "POST", { orders: orders.slice(i, i + 2500) });
}
let AC = {};
function showAuth(mode = "login", step = "email") {
  const v = $("#authv"); v.hidden = false; document.documentElement.lang = LANG; clearInterval(AC.timer);
  const logo = $(".brand svg").outerHTML.replace("<svg", '<svg width="30" height="30"');
  const head = `<div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:10px;align-items:center;font-weight:700">${logo} Ghostdesk</div><div class="seg" id="alang">${[["en", "EN"], ["fr", "FR"], ["ka", "ქარ"]].map(([l, n]) => `<button data-l="${l}" class="${LANG === l ? "on" : ""}">${n}</button>`).join("")}</div></div>
    <p class="sub" style="margin-top:12px">${L("სალარო, თვითღირებულება, საწყობი და ანალიტიკა სწრაფი კვებისთვის", "POS, recipe costing, inventory and analytics for fast food", "Caisse, coût de revient, stock et analyses pour la restauration rapide")}</p>`;
  const demoBlock = step === "email" ? `<button class="demobtn" data-demo="owner"><b>${t("demo_btn")}</b><small>${t("demo_sub")}</small></button>
    <div class="demoroles">${["owner", "manager", "cashier"].map(r => `<button data-demo="${r}">${t(r)}<small>${t("r_" + r + "_d")}</small></button>`).join("")}</div><div class="orline">${t("or_acc")}</div>` : "";
  const body = step === "email"
    ? `<h2>${mode === "login" ? t("signin") : t("signup")}</h2><form id="af" novalidate>${mode === "signup" ? `<label class="f">${t("restname")}<input class="in" name="org" required maxlength="80" autocomplete="organization" value="${esc(AC.org || "")}"></label><label class="f">${t("yourname")}<input class="in" name="name" required maxlength="80" autocomplete="name" value="${esc(AC.name || "")}"></label>` : ""}
      <label class="f">${t("email")}<input class="in" name="email" type="email" required autocomplete="email" inputmode="email" value="${esc(AC.email || "")}"></label>
      ${mode === "signup" ? `<div class="fr"><label class="f">${t("currency")}<select class="in" name="cur">${["EUR", "USD", "GEL"].map(c => `<option ${c === (AC.cur || (LANG === "ka" ? "GEL" : "EUR")) ? "selected" : ""}>${c}</option>`).join("")}</select></label><label class="f">${t("vatrate")}<input class="in num" name="vat" type="number" value="${AC.vat ?? (LANG === "ka" ? 18 : 10)}" min="0" max="40" step="0.5"></label></div>
      <label style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:#cfcce4"><input type="checkbox" name="demo" ${AC.demo ? "checked" : ""}> ${t("startdemo")}</label>` : ""}
      <p class="err" id="aerr"></p><button class="btn lg" id="ago">${t("send_code")}</button><p class="note">${t("code_how")}</p></form>
      <div class="alt">${mode === "login" ? `${t("nouser")} <button data-m="signup">${t("signup")}</button>` : `${t("haveuser")} <button data-m="login">${t("signin")}</button>`}</div>`
    : `<h2>${t("code_title")}</h2><p class="sub">${t("code_sent")} <b style="color:#fff">${esc(AC.email)}</b></p><form id="cf" novalidate style="margin-top:14px">
      <input class="in codein" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-label="${t("code_title")}">
      <p class="err" id="aerr"></p><button class="btn lg" id="ago">${mode === "login" ? t("signin") : t("signup")}</button></form><p class="note" style="margin-top:10px">${t("code_note")}</p>
      <div class="alt"><button id="resend" disabled></button> · <button id="chg">${t("change_email")}</button></div>`;
  const feats = [[L("რეალური თვითღირებულება", "Real food cost", "Vrai coût matière"), L("რეცეპტი გრამამდე, დანაკარგით", "Recipes costed to the gram, waste included", "Recettes au gramme, pertes comprises")],
    [L("საწყობი თავისით ითვლის", "Stock that counts itself", "Stock automatique"), L("ყოველი გაყიდვა ჩამოწერს ინგრედიენტებს", "Every sale deducts its ingredients", "Chaque vente déduit ses ingrédients")],
    [L("სამზარეულოს ეკრანი", "Kitchen display", "Écran cuisine"), L("შეკვეთები სალაროდან წამებში", "Tickets from the till in seconds", "Tickets de la caisse en quelques secondes")],
    [L("ინტერნეტის გარეშეც", "Works offline", "Fonctionne hors ligne"), L("გაყიდვა არ ჩერდება", "The till never stops", "La caisse ne s'arrête jamais")]];
  const hero = `<section class="ahero" aria-hidden="true"><p class="akick">Ghostdesk · ${L("რესტორნის სისტემა", "Restaurant OS", "Logiciel de restaurant")}</p><h1>${L("ყველა ციფრი, <em>ერთ ეკრანზე.</em>", "Every number, <em>one screen.</em>", "Tous vos chiffres, <em>un seul écran.</em>")}</h1>
    <div class="amock"><div class="amk"><small>${t("revenue")}</small><b>€38,779</b><i class="up">▲ 4.2%</i></div><div class="amk"><small>${t("foodcost")}</small><b>29.8%</b><i class="up">${t("target_hit")}</i></div><div class="amk"><small>${t("netprofit")}</small><b>€9,412</b><i class="up">▲ 6.1%</i></div>
      <svg viewBox="0 0 300 70" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b7cff" stop-opacity=".45"/><stop offset="1" stop-color="#8b7cff" stop-opacity="0"/></linearGradient></defs><path d="M0,52 L25,44 L50,48 L75,34 L100,38 L125,26 L150,31 L175,20 L200,25 L225,14 L250,18 L275,8 L300,11 L300,70 L0,70Z" fill="url(#ag)"/><path d="M0,52 L25,44 L50,48 L75,34 L100,38 L125,26 L150,31 L175,20 L200,25 L225,14 L250,18 L275,8 L300,11" fill="none" stroke="#b3a8ff" stroke-width="2"/></svg></div>
    <ul class="afeat">${feats.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join("")}</ul><p class="atrust">${L("Cloudflare-ის სერვერები · მონაცემები ევროპაში · შესვლა ერთჯერადი კოდით", "Cloudflare edge servers · data stored in Europe · one-time code sign-in", "Serveurs Cloudflare · données en Europe · connexion par code à usage unique")}</p></section>`;
  v.innerHTML = `<div class="awrap">${hero}<div class="authbox">${head}${demoBlock}${body}<p class="demo" style="margin-top:12px">${t("madeby")} <a href="https://midnightghost.shop" target="_blank" rel="noopener">Midnight Ghost Studio</a></p></div></div>`;
  $("#alang", v).onclick = e => { const b = e.target.closest("button"); if (!b) return; LANG = b.dataset.l; localStorage.setItem(KEY + "-lang", LANG); showAuth(mode, step); };
  $$("[data-demo]", v).forEach(b => b.onclick = () => enterDemo(b.dataset.demo, true));
  const err = $("#aerr", v), btn = $("#ago", v);
  const requestCode = async () => api("/auth/code", "POST", { email: AC.email, purpose: mode, org: AC.org, name: AC.name, cur: AC.cur, vat: AC.vat, lang: LANG });
  if (step === "email") {
    $(".alt", v).onclick = e => { const b = e.target.closest("button[data-m]"); if (b) showAuth(b.dataset.m); };
    $("#af", v).onsubmit = async e => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
      AC = { ...AC, email: String(f.email || "").trim().toLowerCase(), org: f.org, name: f.name, cur: f.cur, vat: +f.vat, demo: !!f.demo };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(AC.email) || (mode === "signup" && (!AC.org || !AC.name))) { err.textContent = t("e_fields"); return; }
      err.textContent = ""; btn.disabled = true; btn.textContent = t("loading");
      try { await requestCode(); AC.sentAt = Date.now(); showAuth(mode, "code"); }
      catch (x) { err.textContent = errMsg(x); btn.disabled = false; btn.textContent = t("send_code"); }
    };
    setTimeout(() => $("#af input", v)?.focus(), 50);
  } else {
    const rs = $("#resend", v), tick = () => { const left = Math.ceil((AC.sentAt + 60e3 - Date.now()) / 1000); rs.disabled = left > 0; rs.textContent = left > 0 ? t("resend_in").replace("{s}", left) : t("resend"); };
    tick(); AC.timer = setInterval(tick, 1000);
    rs.onclick = async () => { rs.disabled = true; try { await requestCode(); AC.sentAt = Date.now(); err.textContent = ""; toast(t("code_sent") + " " + AC.email, "var(--vio)"); } catch (x) { err.textContent = errMsg(x); } tick(); };
    $("#chg", v).onclick = () => showAuth(mode, "email");
    const inp = $(".codein", v);
    inp.oninput = () => { inp.value = inp.value.replace(/\D/g, "").slice(0, 6); if (inp.value.length === 6) $("#cf", v).requestSubmit(); };
    $("#cf", v).onsubmit = async e => {
      e.preventDefault(); const code = inp.value; if (code.length !== 6) { err.textContent = t("e_bad_code"); return; }
      err.textContent = ""; btn.disabled = true; btn.textContent = t("loading");
      try {
        const r = await api("/auth/verify", "POST", { email: AC.email, code });
        localStorage.setItem(TOKK, r.token); clearInterval(AC.timer);
        if (r.created) {
          btn.textContent = t("importing");
          const keep = S; demo(); const src = AC.demo ? S : { v: 1, cats: S.cats, ings: [], items: [], orders: [], purchases: [], wastes: [], expenses: [], counter: 1001 };
          src.cfg = { name: AC.org, cur: AC.cur, vat: AC.vat || 0, target: 33 }; S = keep; await uploadState(trimDemo(src));
        }
        AC = {}; await enterCloud();
      } catch (x) { err.textContent = errMsg(x); btn.disabled = false; btn.textContent = mode === "login" ? t("signin") : t("signup"); inp.select(); }
    };
    setTimeout(() => inp.focus(), 50);
  }
}

/* ============ cost engine ============ */
const ING = id => S.ings.find(x => x.id === id), ITEM = id => S.items.find(x => x.id === id);
const lineUnit = u => u === "kg" ? L("გ", "g", "g") : u === "l" ? L("მლ", "ml", "ml") : L("ც", "pcs", "pc");
const toBase = (q, u) => (u === "kg" || u === "l") ? q / 1000 : q; // recipe qty in g/ml/pcs -> purchase unit
const effCost = g => g.cost / Math.max(0.01, 1 - (g.waste || 0) / 100);
function lineCostOf(l, depth = 0) { if (l.item) return itemCost(ITEM(l.item), depth + 1) * l.qty; const g = ING(l.ing); return g ? effCost(g) * toBase(l.qty, g.unit) : 0; }
function itemCost(it, depth = 0) { if (!it || depth > 4) return 0; return (it.pack || 0) + it.recipe.reduce((a, l) => a + lineCostOf(l, depth), 0); }
const net = p => p / (1 + S.cfg.vat / 100);
function needs(it, mult = 1, acc = {}, depth = 0) {
  if (!it || depth > 4) return acc;
  for (const l of it.recipe) { if (l.item) needs(ITEM(l.item), mult * l.qty, acc, depth + 1); else { const g = ING(l.ing); if (g) acc[g.id] = (acc[g.id] || 0) + toBase(l.qty, g.unit) * mult; } }
  return acc;
}
const deduct = (it, mult) => { const n = needs(it, mult); for (const id in n) { const g = ING(id); g.stock = r3(g.stock - n[id]); } };
const canMake = it => { const n = needs(it); let m = Infinity; for (const id in n) if (n[id] > 0) m = Math.min(m, Math.floor(Math.max(0, ING(id).stock) / n[id])); return m === Infinity ? 999 : m; };
const stockState = g => g.stock <= 0 ? "out" : g.stock < g.min ? "low" : "ok";

/* ============ demo data ============ */
function demo() {
  seed = 42;
  const ings = [
    ["bun", "ბურგერის ფუნთუშა", "Burger bun", "pcs", .5, 0, 220, 80, "Lomi Bakery"], ["beef", "საქონლის ფარში", "Beef mince", "kg", 18, 3, 14, 6, "Meat House"], ["ched", "ჩედარის ფირფიტა", "Cheddar slice", "pcs", .5, 0, 300, 100, "Dairy Pro"],
    ["lett", "სალათის ფურცელი", "Lettuce", "kg", 8, 15, 3, 1.5, "Green Market"], ["tom", "პომიდორი", "Tomato", "kg", 5, 10, 9, 3, "Green Market"], ["oni", "ხახვი", "Onion", "kg", 2.5, 12, 7, 2, "Green Market"],
    ["pick", "მწნილი", "Pickles", "kg", 9, 0, 4, 1, "Green Market"], ["bsauce", "ბურგერის სოუსი", "Burger sauce", "kg", 12, 0, 5, 1.5, "Sauce Co"], ["fries", "გაყინული კარტოფილი", "Frozen fries", "kg", 6, 2, 60, 20, "Frost Foods"],
    ["oil", "საფრიტიურე ზეთი", "Frying oil", "l", 7, 0, 30, 10, "Frost Foods"], ["chick", "ქათმის ბარკალი", "Chicken thigh", "kg", 11, 8, 18, 8, "Meat House"], ["lav", "ლავაში", "Lavash", "pcs", .8, 0, 140, 60, "Lomi Bakery"],
    ["gsauce", "ნივრის სოუსი", "Garlic sauce", "kg", 10, 0, 6, 2, "Sauce Co"], ["cab", "კომბოსტო", "Cabbage", "kg", 2, 15, 8, 3, "Green Market"], ["cuc", "კიტრი", "Cucumber", "kg", 4, 5, 5, 2, "Green Market"],
    ["saus", "სოსისი", "Sausage", "pcs", .9, 0, 46, 60, "Meat House"], ["hbun", "ჰოთდოგის ფუნთუშა", "Hot dog bun", "pcs", .45, 0, 120, 60, "Lomi Bakery"], ["ketch", "კეტჩუპი", "Ketchup", "kg", 6, 0, 7, 2, "Sauce Co"],
    ["must", "მდოგვი", "Mustard", "kg", 8, 0, 2.5, 1, "Sauce Co"], ["cola", "კოლა 0.33", "Cola 0.33 can", "pcs", 1.05, 0, 190, 72, "Drinks GE"], ["lem", "ლიმონათი 0.5", "Lemonade 0.5", "pcs", 1.25, 0, 140, 48, "Drinks GE"],
    ["imer", "იმერული ყველი", "Imeruli cheese", "kg", 16, 0, 3.2, 4, "Dairy Pro"], ["flour", "ფქვილი", "Flour", "kg", 1.8, 0, 40, 15, "Lomi Bakery"], ["egg", "კვერცხი", "Egg", "pcs", .35, 0, 150, 60, "Dairy Pro"],
    ["butter", "კარაქი", "Butter", "kg", 28, 0, 3, 1, "Dairy Pro"], ["ice", "ნაყინი", "Ice cream", "kg", 14, 0, 7, 3, "Dairy Pro"], ["coffee", "ყავის მარცვალი", "Coffee beans", "kg", 45, 0, 2.2, 1, "Bean Roasters"],
    ["milk", "რძე", "Milk", "l", 3.5, 0, 16, 8, "Dairy Pro"], ["cup", "ჭიქა / ქაღალდის ყუთი", "Cup / paper box", "pcs", .12, 0, 900, 300, "PackIt"], ["box", "ბურგერის ყუთი", "Burger box", "pcs", .3, 0, 260, 150, "PackIt"],
    ["bag", "ქაღალდის პაკეტი", "Paper bag", "pcs", .1, 0, 700, 300, "PackIt"], ["salt", "მარილი", "Salt", "kg", 1, 0, 10, 2, "Green Market"],
  ].map(([id, ka, en, unit, cost, waste, stock, min, sup]) => ({ id, name: { ka, en }, unit, cost, waste, stock, min, sup }));
  const cats = [["burg", "", "ბურგერები", "Burgers"], ["wrap", "", "შაურმა და ჰოთდოგი", "Wraps & hot dogs"], ["side", "", "გარნირი", "Sides"], ["bake", "", "ცომეული", "Bakery"], ["drink", "", "სასმელი", "Drinks"], ["dess", "", "დესერტი", "Desserts"], ["combo", "", "კომბო", "Combos"]]
    .map(([id, em, ka, en]) => ({ id, em, name: { ka, en } }));
  const I = (id, cat, em, ka, en, price, recipe) => ({ id, cat, em, name: { ka, en }, price, pack: 0, recipe: recipe.map(([k, q]) => k[0] === "@" ? { item: k.slice(1), qty: q } : { ing: k, qty: q }), active: true });
  const items = [
    I("classic", "burg", "", "კლასიკური ბურგერი", "Classic burger", 16, [["bun", 1], ["beef", 150], ["ched", 1], ["lett", 20], ["tom", 30], ["oni", 15], ["pick", 15], ["bsauce", 25], ["box", 1]]),
    I("double", "burg", "", "დაბლ ჩიზბურგერი", "Double cheeseburger", 23, [["bun", 1], ["beef", 300], ["ched", 2], ["oni", 20], ["pick", 20], ["bsauce", 30], ["ketch", 15], ["box", 1]]),
    I("chickb", "burg", "", "ქათმის ბურგერი", "Chicken burger", 15, [["bun", 1], ["chick", 140], ["lett", 20], ["tom", 30], ["gsauce", 30], ["oil", 30], ["box", 1]]),
    I("shaw", "wrap", "", "ქათმის შაურმა", "Chicken shawarma", 12, [["lav", 1], ["chick", 160], ["gsauce", 40], ["cab", 40], ["tom", 30], ["cuc", 30], ["fries", 40], ["oil", 15], ["bag", 1]]),
    I("shawxl", "wrap", "", "შაურმა XL", "Shawarma XL", 17, [["lav", 1.5], ["chick", 240], ["gsauce", 55], ["cab", 50], ["tom", 40], ["cuc", 40], ["fries", 60], ["oil", 20], ["bag", 1]]),
    I("hotdog", "wrap", "", "ჰოთდოგი", "Hot dog", 7.5, [["hbun", 1], ["saus", 1], ["ketch", 15], ["must", 10], ["oni", 15], ["bag", 1]]),
    I("friesm", "side", "", "კარტოფილი ფრი M", "Fries M", 5.5, [["fries", 150], ["oil", 30], ["salt", 2], ["cup", 1]]),
    I("friesl", "side", "", "კარტოფილი ფრი L", "Fries L", 7.5, [["fries", 220], ["oil", 45], ["salt", 3], ["cup", 1]]),
    I("imeruli", "bake", "", "იმერული ხაჭაპური", "Imeruli khachapuri", 13, [["flour", 200], ["imer", 220], ["egg", 1], ["butter", 15], ["box", 1]]),
    I("colaI", "drink", "", "კოლა 0.33", "Cola 0.33", 4, [["cola", 1]]),
    I("lemI", "drink", "", "ლიმონათი 0.5", "Lemonade 0.5", 4.5, [["lem", 1]]),
    I("coffee", "drink", "", "ყავა ლატე", "Latte", 5.5, [["coffee", 18], ["milk", 150], ["cup", 1]]),
    I("iceI", "dess", "", "ნაყინი", "Ice cream", 5, [["ice", 120], ["cup", 1]]),
    I("combo1", "combo", "", "კომბო: ბურგერი + ფრი + კოლა", "Combo: burger + fries + cola", 22.9, [["@classic", 1], ["@friesm", 1], ["@colaI", 1]]),
    I("combo2", "combo", "", "კომბო: შაურმა + ლიმონათი", "Combo: shawarma + lemonade", 15.5, [["@shaw", 1], ["@lemI", 1]]),
  ];
  const FRN = {"ing": {"bun": "Pain burger", "beef": "Bœuf haché", "ched": "Tranche de cheddar", "lett": "Salade", "tom": "Tomate", "oni": "Oignon", "pick": "Cornichons", "bsauce": "Sauce burger", "fries": "Frites surgelées", "oil": "Huile de friture", "chick": "Haut de cuisse de poulet", "lav": "Lavash", "gsauce": "Sauce à l'ail", "cab": "Chou", "cuc": "Concombre", "saus": "Saucisse", "hbun": "Pain hot-dog", "ketch": "Ketchup", "must": "Moutarde", "cola": "Cola 33 cl", "lem": "Limonade 50 cl", "imer": "Fromage imeruli", "flour": "Farine", "egg": "Œuf", "butter": "Beurre", "ice": "Glace", "coffee": "Café en grains", "milk": "Lait", "cup": "Gobelet / boîte carton", "box": "Boîte burger", "bag": "Sac papier", "salt": "Sel"}, "cat": {"burg": "Burgers", "wrap": "Wraps & hot-dogs", "side": "Accompagnements", "bake": "Boulangerie", "drink": "Boissons", "dess": "Desserts", "combo": "Menus"}, "item": {"classic": "Burger classique", "double": "Double cheeseburger", "chickb": "Burger au poulet", "shaw": "Shawarma poulet", "shawxl": "Shawarma XL", "hotdog": "Hot-dog", "friesm": "Frites M", "friesl": "Frites L", "imeruli": "Khatchapouri imeruli", "colaI": "Cola 33 cl", "lemI": "Limonade 50 cl", "coffee": "Latte", "iceI": "Glace", "combo1": "Menu : burger + frites + cola", "combo2": "Menu : shawarma + limonade"}};
  ings.forEach(g => g.name.fr = FRN.ing[g.id]); cats.forEach(c => c.name.fr = FRN.cat[c.id]); items.forEach(i => i.name.fr = FRN.item[i.id]);
  S = { v: 1, logs: [], cfg: { name: L("Ghost Burger · ვაკე", "Ghost Burger · Nice", "Ghost Burger · Nice"), cur: LANG === "ka" ? "GEL" : "EUR", vat: LANG === "ka" ? 18 : 10, target: 33, lang: LANG }, cats, ings, items, orders: [], purchases: [], wastes: [], expenses: [], counter: 1001 };
  const pop = { classic: 18, double: 9, chickb: 7, shaw: 20, shawxl: 6, hotdog: 8, friesm: 16, friesl: 9, imeruli: 7, colaI: 17, lemI: 9, coffee: 6, iceI: 5, combo1: 12, combo2: 7 };
  const keys = Object.keys(pop), totalW = keys.reduce((a, k) => a + pop[k], 0);
  const pick = () => { let r = rnd() * totalW; for (const k of keys) { r -= pop[k]; if (r <= 0) return k; } return keys[0]; };
  const costs = Object.fromEntries(items.map(i => [i.id, r2(itemCost(i))]));
  const hourW = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 7, 10, 8, 4, 3, 4, 6, 9, 10, 8, 5, 2], hwT = hourW.reduce((a, b) => a + b, 0);
  const now = new Date();
  for (let d = 59; d >= 0; d--) {
    const day = addDays(now, -d), wd = day.getDay();
    let n = Math.round((wd === 5 || wd === 6 ? 118 : wd === 0 ? 100 : 78) * (0.88 + rnd() * .24) * (1 + (59 - d) * .002));
    if (d === 0) { const h = now.getHours(); n = h < 11 ? 0 : Math.round(n * Math.min(1, (h - 10) / 13)); }
    for (let k = 0; k < n; k++) {
      let r = rnd() * hwT, h = 11; for (let i = 0; i < 24; i++) { r -= hourW[i]; if (r <= 0) { h = i; break; } }
      if (d === 0 && h >= now.getHours()) h = Math.max(11, now.getHours() - 1);
      const tm = new Date(day); tm.setHours(h, Math.floor(rnd() * 60), 0, 0);
      const lines = {}; const nl = rnd() < .5 ? 1 : rnd() < .75 ? 2 : 3;
      for (let j = 0; j < nl; j++) { const id = pick(); lines[id] = (lines[id] || 0) + (rnd() < .12 ? 2 : 1); }
      S.orders.push({ id: 0, t: tm.getTime(), pay: rnd() < .68 ? "card" : "cash", disc: rnd() < .06 ? 10 : 0, lines: Object.entries(lines).map(([id, q]) => [id, q, items.find(x => x.id === id).price, costs[id]]), by: "demo" });
    }
  }
  [[13, "ready", "here", "4", ["classic", "friesm", "colaI"], ""], [9, "prep", "away", "", ["shaw", "lemI"], L("ხახვის გარეშე", "No onions", "Sans oignon")], [5, "new", "here", "7", ["double", "friesl", "coffee"], ""], [2, "new", "deliv", "", ["combo1", "iceI"], L("კარზე დარეკეთ", "Ring the bell", "Sonnez à la porte")]]
    .forEach(([m, st, type, table, ids, note]) => S.orders.push({ id: 0, t: now.getTime() - m * 60e3, pay: "card", disc: 0, lines: ids.map(id => [id, 1, items.find(x => x.id === id).price, costs[id]]), by: "demo", st, type, ...(table ? { table } : {}), ...(note ? { note } : {}) }));
  S.orders.sort((a, b) => a.t - b.t).forEach(o => o.id = S.counter++);
  S.logs = [{ id: uid("l"), t: now.getTime() - 3 * 3600e3, by: WHO.manager[LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1], role: "manager", act: "price", d: `${L("ქათმის შაურმა", "Chicken shawarma", "Shawarma poulet")} · 11.5 → 12` },
    { id: uid("l"), t: now.getTime() - 26 * 3600e3, by: WHO.owner[LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1], role: "owner", act: "void", d: `#${S.counter - 140} · 16 · ${L("შეცდომით გატარდა", "Entered by mistake", "Saisie par erreur")}` },
    { id: uid("l"), t: now.getTime() - 50 * 3600e3, by: WHO.owner[LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1], role: "owner", act: "user_add", d: `${WHO.cashier[LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1]} · cashier` }];
  const vo = S.orders[S.orders.length - 140]; if (vo) { vo.void = { by: S.logs[1].by, t: S.logs[1].t, reason: L("შეცდომით გატარდა", "Entered by mistake", "Saisie par erreur") }; }
  S = cleanState(S);
  const P = (d, sup, inv, lines) => ({ id: uid("p"), date: ds(addDays(now, -d)), sup, inv, lines: lines.map(([ing, qty, total]) => ({ ing, qty, total })) });
  S.purchases = [P(1, "Meat House", "MH-2291", [["beef", 20, 440], ["chick", 25, 325], ["saus", 100, 90]]), P(2, "Green Market", "GM-0812", [["tom", 15, 75], ["oni", 10, 25], ["lett", 5, 40], ["cab", 10, 20], ["cuc", 8, 32]]),
    P(4, "Lomi Bakery", "LB-551", [["bun", 300, 180], ["lav", 200, 160], ["hbun", 150, 67.5]]), P(6, "Frost Foods", "FF-7731", [["fries", 80, 480], ["oil", 40, 280]]), P(9, "Drinks GE", "DG-118", [["cola", 240, 288], ["lem", 144, 216]]),
    P(16, "Meat House", "MH-2240", [["beef", 22, 484], ["chick", 28, 364]]), P(23, "Dairy Pro", "DP-091", [["ched", 400, 200], ["imer", 15, 240], ["egg", 180, 63], ["milk", 30, 105]])];
  const W = (d, ing, qty, reason) => ({ id: uid("w"), date: ds(addDays(now, -d)), ing, qty, reason, cost: r2(effCost(ings.find(g => g.id === ing)) * qty) });
  S.wastes = [W(0, "tom", .8, "r_spoil"), W(1, "lett", .5, "r_spoil"), W(2, "fries", 1.2, "r_drop"), W(3, "bun", 12, "r_expired"), W(5, "beef", .6, "r_staff"), W(8, "milk", 2, "r_expired"), W(14, "chick", 1.1, "r_spoil"), W(19, "lav", 8, "r_expired")];
  const FRE = { e_rent: "Loyer · Vieux-Nice", e_salary: "Salaires (6 employés)", e_util: "Électricité, gaz, eau", e_mkt: "Publicité Instagram", e_soft: "Caisse et comptabilité", e_other: "Réparation de la friteuse" };
  const E = (cat, ka, en, amount, period, d = 40) => ({ id: uid("e"), cat, name: L(ka, en, FRE[cat]), amount, period, date: ds(addDays(now, -d)) });
  S.expenses = [E("e_rent", "იჯარა · ვაკე", "Rent · Old Town", 4200, "monthly"), E("e_salary", "ხელფასები (6 თანამშრომელი)", "Salaries (6 staff)", 11400, "monthly"), E("e_util", "დენი, გაზი, წყალი", "Power, gas, water", 1350, "monthly"),
    E("e_mkt", "Instagram რეკლამა", "Instagram ads", 700, "monthly"), E("e_soft", "POS და ბუღალტერია", "POS and accounting", 120, "monthly"), E("e_other", "ფრიტიურის შეკეთება", "Fryer repair", 380, "once", 12)];
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && s.items) { S = cleanState(s); return; } } catch (e) {} demo(); save(); }

/* ============ analytics ============ */
const DAYMS = 864e5;
const sod = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
function range(key) {
  const now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999);
  if (key === "today") return [sod(now), end];
  if (key === "d7") return [sod(addDays(now, -6)), end];
  if (key === "month") return [new Date(now.getFullYear(), now.getMonth(), 1), end];
  if (key === "lastmonth") return [new Date(now.getFullYear(), now.getMonth() - 1, 1), new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999)];
  return [sod(addDays(now, -29)), end];
}
const orderTotal = o => o.lines.reduce((a, [, q, p]) => a + q * p, 0) * (1 - o.disc / 100);
function stats(a, b) {
  const o = S.orders.filter(x => !x.void && x.t >= +a && x.t <= +b);
  let gross = 0, cogs = 0, cash = 0, card = 0; const per = {}, byDay = {}, byCat = {}, heat = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const x of o) {
    const f = 1 - x.disc / 100; let g = 0, c = 0;
    for (const [id, q, p, cs] of x.lines) {
      g += p * q * f; c += cs * q;
      const k = per[id] || (per[id] = { q: 0, rev: 0, cost: 0 }); k.q += q; k.rev += p * q * f; k.cost += cs * q;
      const cat = ITEM(id)?.cat || "?", bc = byCat[cat] || (byCat[cat] = { rev: 0, cost: 0, q: 0 }); bc.rev += p * q * f; bc.cost += cs * q; bc.q += q;
    }
    gross += g; cogs += c; x.pay === "cash" ? cash += g : card += g;
    const d = ds(x.t), bd = byDay[d] || (byDay[d] = { rev: 0, cost: 0, n: 0 }); bd.rev += g; bd.cost += c; bd.n++;
    const tm = new Date(x.t); heat[(tm.getDay() + 6) % 7][tm.getHours()]++;
  }
  const days = Math.max(1, Math.round((+b - +a) / DAYMS));
  const A = ds(a), B = ds(b);
  const wst = S.wastes.filter(w => w.date >= A && w.date <= B).reduce((s, w) => s + w.cost, 0);
  let opex = 0; for (const e of S.expenses) { if (e.period === "monthly") opex += e.amount * 12 / 365 * days; else if (e.date >= A && e.date <= B) opex += e.amount; }
  const netRev = net(gross), vatOut = gross - netRev;
  const purch = S.purchases.filter(p => p.date >= A && p.date <= B).reduce((s, p) => s + p.lines.reduce((t2, l) => t2 + l.total, 0), 0);
  const vatIn = purch - net(purch);
  const grossProfit = netRev - cogs - wst, netProfit = grossProfit - opex;
  return { o, n: o.length, gross, netRev, vatOut, vatIn, purch, cogs, wst, opex, grossProfit, netProfit, cash, card, per, byDay, byCat, heat, days, fc: netRev ? cogs / netRev : 0, gm: netRev ? grossProfit / netRev : 0, avg: o.length ? gross / o.length : 0 };
}
function engineering(s) {
  const its = S.items.filter(i => s.per[i.id]);
  const out = { stars: [], plow: [], puzz: [], dogs: [] }; if (!its.length) return out;
  const totQ = its.reduce((a, i) => a + s.per[i.id].q, 0), popTh = .7 / its.length;
  const cm = i => net(i.price) - itemCost(i), avgCm = its.reduce((a, i) => a + cm(i) * s.per[i.id].q, 0) / totQ;
  for (const i of its) { const pop = s.per[i.id].q / totQ >= popTh, hi = cm(i) >= avgCm; out[pop && hi ? "stars" : pop ? "plow" : hi ? "puzz" : "dogs"].push(i); }
  return out;
}

/* ============ UI shell ============ */
const IC = {
  dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>', pos: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10M12 16v4M7 9h4"/>', menu: '<path d="M4 6h16M4 12h16M4 18h10"/><circle cx="19" cy="18" r="2"/>',
  stock: '<path d="m3 7 9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/>', purchases: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>', waste: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  expenses: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', reports: '<path d="M3 21h18M5 17V10M10 17V6M15 17v-5M20 17V8"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  shift: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', kds: '<path d="M7 14a4 4 0 1 1 1.6-7.7A4.5 4.5 0 0 1 15.4 6 4 4 0 1 1 17 14v6H7z"/><path d="M7 17h10"/>',
  orders: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11.5h6M9 15.5h3.5"/>', team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.7 2.7 2.4 3 5.2"/>',
};
const XI = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>', SI = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="color:var(--mute);flex:none"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const catColor = id => PAL[Math.max(0, S.cats.findIndex(c => c.id === id)) % PAL.length];
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const ROLE = { owner: ["dash", "pos", "kds", "orders", "menu", "stock", "purchases", "waste", "expenses", "reports", "team", "settings"], manager: ["dash", "pos", "kds", "orders", "menu", "stock", "purchases", "waste"], cashier: ["pos", "kds", "shift"] };
const NAVG = [["g_ops", ["dash", "pos", "kds", "orders", "shift"]], ["g_stock", ["menu", "stock", "purchases", "waste"]], ["g_money", ["expenses", "reports"]], ["g_sys", ["team", "settings"]]];
const WHO = { owner: ["ნიკა ბერიძე", "Alex Morgan", "Camille Laurent"], manager: ["ანა გელაშვილი", "Sam Rivera", "Julie Martin"], cashier: ["ლუკა მამულაშვილი", "Leo Bennett", "Hugo Bernard"] };
const who = () => CLOUD ? ME.name : WHO[role][LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1];
let role = localStorage.getItem(KEY + "-role") || "owner", page = "dash", per = "d30";
if (!ROLE[role]) role = "owner";
function toast(m, c = "var(--green)") { const x = document.createElement("div"); x.className = "toast"; x.innerHTML = `<i style="background:${c}"></i><span></span>`; x.lastChild.textContent = m; $("#toasts").append(x); setTimeout(() => { x.style.transition = "opacity .4s"; x.style.opacity = 0; setTimeout(() => x.remove(), 400); }, 2600); }
const nm = o => o ? (o.name?.[LANG] || (LANG === "ka" ? o.name?.ka || o.name?.en : o.name?.en || o.name?.ka) || o.name?.fr || "?") : "?";
const catOf = id => S.cats.find(c => c.id === id);

function shell() {
  document.documentElement.lang = LANG;
  $("#bizName").textContent = S.cfg.name; $("#bizSub").textContent = "Ghostdesk · " + (L("რესტორნის მართვა", "restaurant OS", "gestion de restaurant"));
  const low = S.ings.filter(g => stockState(g) !== "ok").length;
  $("#nav").innerHTML = NAVG.map(([g, ps]) => { const vis = ps.filter(p => ROLE[role].includes(p)); return vis.length ? `<h6>${t(g)}</h6>` + vis.map(p => `<a href="#${p}" class="${p === page ? "on" : ""}">${ico(p)}${t(p)}${p === "stock" && low ? `<span class="badge">${low}</span>` : ""}</a>`).join("") : ""; }).join("");
  const db = $("#demobar"); db.hidden = CLOUD;
  if (!CLOUD) { db.innerHTML = `<span class="dtag">${t("demo_bar")}</span><span class="lab">${t("demo_view")}</span><div class="seg" id="dseg">${["owner", "manager", "cashier"].map(r => `<button data-r="${r}" class="${r === role ? "on" : ""}">${t(r)}</button>`).join("")}</div>
      <div class="r"><button class="btn sm g" id="dreset" title="${t("demo_reset")}">${t("demo_reset")}</button><button class="btn sm" id="dacc">${t("demo_acc")}</button><button class="btn sm g" id="dexit">${t("demo_exit")}</button></div>`;
    $("#dseg").onclick = e => { const b = e.target.closest("button[data-r]"); if (!b) return; role = b.dataset.r; localStorage.setItem(KEY + "-role", role); go(ROLE[role].includes(page) ? page : ROLE[role][0]); };
    $("#dreset").onclick = () => enterDemo(role, true);
    $("#dacc").onclick = () => { localStorage.removeItem(MODEK); showAuth("signup"); };
    $("#dexit").onclick = () => { localStorage.removeItem(MODEK); showAuth("login"); }; }
  $("#roles").hidden = true;
  $("#roles").innerHTML = CLOUD ? "" : ["owner", "manager", "cashier"].map(r => `<button data-r="${r}" class="${r === role ? "on" : ""}">${t(r)}</button>`).join("");
  const w = who();
  $("#me").innerHTML = `<span class="av">${esc(w.split(" ").map(s => s[0]).join("").slice(0, 2))}</span><div style="min-width:0;flex:1"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(w)}</b><small>${t(role)}${CLOUD ? "" : " · " + t("demo_short")}</small></div>${CLOUD ? `<button class="btn sm g" id="so">${t("signout")}</button>` : ""}`;
  if (CLOUD) $("#so").onclick = () => signOut();
  $$("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
}
const SUB = { kds: "sub_kds", orders: "sub_orders", dash: "sub_dash", pos: "sub_pos", menu: "sub_menu", stock: "sub_stock", purchases: "sub_pur", waste: "sub_waste", expenses: "sub_exp", reports: "sub_rep", settings: "sub_set", shift: "sub_shift", team: "sub_team" };
function go(p) {
  if (!ROLE[role].includes(p)) p = ROLE[role][0];
  page = p; closeDrawer(); document.body.classList.remove("nav");
  shell();
  $("#title").textContent = t(p); $("#subtitle").textContent = t(SUB[p]);
  $("#topR").innerHTML = ""; $("#view").innerHTML = "";
  VIEWS[p]();
  if (location.hash.slice(1) !== p) history.replaceState(null, "", "#" + p);
}
const rerender = () => { const y = scrollY; go(page); scrollTo(0, y); };
addEventListener("hashchange", () => { go(location.hash.slice(1) || "dash"); scrollTo({ top: 0 }); });
$("#roles").onclick = e => { const b = e.target.closest("button[data-r]"); if (!b) return; role = b.dataset.r; localStorage.setItem(KEY + "-role", role); go(ROLE[role].includes(page) ? page : ROLE[role][0]); };
$("#burger").onclick = () => document.body.classList.add("nav");
$("#ckbtn").onclick = () => { document.body.classList.remove("nav"); palette(); };
$("#scrim").onclick = () => { document.body.classList.remove("nav"); closeDrawer(); };
function periodSeg(cb) {
  $("#topR").innerHTML = `<div class="seg" id="perSeg">${["today", "d7", "d30", "month"].map(k => `<button data-k="${k}" class="${k === per ? "on" : ""}">${t(k)}</button>`).join("")}</div>`;
  $("#perSeg").onclick = e => { const b = e.target.closest("button"); if (!b) return; per = b.dataset.k; cb(); };
}
function openDrawer(html, onMount) { const d = $("#drawer"); d.innerHTML = html; d.classList.add("open"); $("#scrim").classList.add("on"); onMount && onMount(d); }
function closeDrawer() { $("#drawer").classList.remove("open"); if (!document.body.classList.contains("nav")) $("#scrim").classList.remove("on"); }
function dlg(html, onMount) { const d = $("#dlg"); d.innerHTML = html; d.showModal(); onMount && onMount(d); }

/* ============ charts ============ */
function lineChart(host, days, rows, series) {
  const W = 760, H = 230, L = 46, B = 24, Tp = 10;
  const max = Math.max(1, ...rows.flatMap(r => series.map(s => r[s.k]))) * 1.1, big = max > 5000;
  const x = i => L + i * (W - L - 6) / Math.max(1, rows.length - 1), y = v => Tp + (1 - v / max) * (H - Tp - B);
  const p = k => rows.map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r[k]).toFixed(1)}`).join("");
  const step = Math.ceil(rows.length / 7);
  host.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}">${[0, .25, .5, .75, 1].map(f => `<line class="gl" x1="${L}" x2="${W}" y1="${y(max * f)}" y2="${y(max * f)}"/><text class="ax" x="${L - 6}" y="${y(max * f) + 3}" text-anchor="end">${fmt(max * f / (big ? 1000 : 1), big ? 1 : 0)}${big ? "K" : ""}</text>`).join("")}
    ${rows.map((r, i) => i % step === 0 || i === rows.length - 1 ? `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${days[i].slice(8)}.${days[i].slice(5, 7)}</text>` : "").join("")}
    ${series.map(s => `<path d="${p(s.k)} L${x(rows.length - 1)},${H - B} L${L},${H - B}Z" fill="${s.c}" opacity=".12"/><path d="${p(s.k)}" fill="none" stroke="${s.c}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}
    <line class="cl" y1="${Tp}" y2="${H - B}" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 4" opacity="0"/><rect class="hit" x="${L}" y="0" width="${W - L}" height="${H}" fill="transparent"/></svg><div class="tip"></div>`;
  const svg = $("svg", host), tip = $(".tip", host), cl = $(".cl", host), hit = $(".hit", host);
  hit.onpointermove = e => { const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(rows.length - 1, Math.round(((e.clientX - r.left) / r.width * W - L) / ((W - L - 6) / Math.max(1, rows.length - 1)))));
    cl.setAttribute("x1", x(i)); cl.setAttribute("x2", x(i)); cl.setAttribute("opacity", 1);
    tip.style.left = x(i) / W * 100 + "%"; tip.style.top = y(rows[i][series[0].k]) / H * r.height + "px"; tip.style.opacity = 1;
    tip.innerHTML = `<b>${days[i]}</b><br>${series.map(s => `<span style="color:${s.c}">●</span> ${s.l}: ${money(rows[i][s.k], 0)}`).join("<br>")}`; };
  hit.onpointerleave = () => { tip.style.opacity = 0; cl.setAttribute("opacity", 0); };
}
function donut(parts, size = 120) {
  const tot = parts.reduce((a, p) => a + p.v, 0) || 1; let a0 = -Math.PI / 2; const R = 46, cx = 60, cy = 60;
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}">${parts.map(p => { const a1 = a0 + p.v / tot * Math.PI * 2, lg = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} A${R},${R} 0 ${lg} 1 ${cx + R * Math.cos(a1 - .0001)},${cy + R * Math.sin(a1 - .0001)}`; a0 = a1; return `<path d="${d}" fill="none" stroke="${p.c}" stroke-width="16"><title>${p.l}</title></path>`; }).join("")}</svg>`;
}
const PAL = ["#8b7cff", "#4fd1c5", "#f06ba8", "#f5c451", "#5aa9ff", "#46d68c", "#ff8f6b"];
const daysIn = (a, b) => { const out = []; for (let d = sod(a); d <= b; d = addDays(d, 1)) out.push(ds(d)); return out; };

/* ============ views ============ */
const VIEWS = {};
VIEWS.dash = function () {
  periodSeg(rerender);
  const [a, b] = range(per), s = stats(a, b), span = +b - +a, prev = stats(new Date(+a - span - 1), new Date(+a - 1));
  const dlt = (c, p) => { if (!p) return ""; const d = (c - p) / Math.abs(p); return `<span class="tag ${d >= 0 ? "ok" : "bad"}">${d >= 0 ? "▲" : "▼"} ${fmt(Math.abs(d) * 100, 1)}%</span>`; };
  const tg = S.cfg.target / 100, fcCls = s.fc <= tg ? "ok" : s.fc <= tg + .04 ? "warn" : "bad";
  const days = daysIn(a, b), rows = days.map(d => ({ rev: s.byDay[d]?.rev || 0, cost: s.byDay[d]?.cost || 0 }));
  const top = Object.entries(s.per).sort((x, y) => y[1].rev - x[1].rev).slice(0, 7);
  const low = S.ings.filter(g => stockState(g) !== "ok").sort((x, y) => x.stock / (x.min || 1) - y.stock / (y.min || 1));
  const eng = engineering(stats(...range("d30")));
  const hm = Math.max(1, ...s.heat.flat());
  const wd = L(["ორშ", "სამ", "ოთხ", "ხუთ", "პარ", "შაბ", "კვი"], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]);
  const catRows = Object.entries(s.byCat).sort((x, y) => y[1].rev - x[1].rev);
  $("#view").innerHTML = `
  <div class="grid g4">
    <div class="card kpi"><div class="lab">${t("revenue")} ${dlt(s.gross, prev.gross)}</div><div class="v num">${money(s.gross, 0)}</div><small>${t("netrev")}: ${money(s.netRev, 0)}</small></div>
    <div class="card kpi"><div class="lab">${t("orders")} ${dlt(s.n, prev.n)}</div><div class="v num">${fmt(s.n)}</div><small>${t("avgcheck")}: ${money(s.avg)}</small></div>
    <div class="card kpi"><div class="lab">${t("foodcost")} <span class="tag ${fcCls}">${t("target")} ${S.cfg.target}%</span></div><div class="v num">${pct(s.fc)}</div><small>${t("cost")}: ${money(s.cogs, 0)}</small></div>
    <div class="card kpi"><div class="lab">${t("netprofit")} ${dlt(s.netProfit, prev.netProfit)}</div><div class="v num" style="color:${s.netProfit >= 0 ? "var(--green)" : "var(--red)"}">${money(s.netProfit, 0)}</div><small>${t("grossm")}: ${pct(s.gm)}</small></div>
  </div>
  <div class="grid g21 mt">
    <div class="card"><div class="ch"><div><h3>${t("salescost")}</h3><p class="sub">${t("byday")} · ${days[0]} → ${days[days.length - 1]}</p></div><div class="r legend"><span><i style="background:#8b7cff"></i>${t("sales")}</span><span><i style="background:#f06ba8"></i>${t("cost")}</span></div></div>
      <div id="lc" style="position:relative"></div></div>
    <div class="card"><div class="ch"><div><h3>${t("lowstock")}</h3><p class="sub">${low.length || ""}</p></div>${ROLE[role].includes("purchases") && low.length ? `<button class="r btn sm g" id="reord">${t("reorder")}</button>` : ""}</div>
      ${low.length ? `<div class="scroll"><table class="tbl"><tbody>${low.slice(0, 7).map(g => `<tr><td>${esc(nm(g))}</td><td class="n num">${fmt(g.stock, g.unit === "pcs" ? 0 : 2)} ${g.unit}</td><td class="n"><span class="tag ${stockState(g) === "out" ? "bad" : "warn"}">${t(stockState(g))}</span></td></tr>`).join("")}</tbody></table></div>` : `<p class="empty">${t("allgood")}</p>`}</div>
  </div>
  <div class="grid g2 mt">
    <div class="card"><div class="ch"><div><h3>${t("topitems")}</h3><p class="sub">${t(per)}</p></div></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("item")}</th><th class="n">${t("qty")}</th><th class="n">${t("revenue")}</th><th class="n">${t("margin")}</th></tr></thead>
      <tbody>${top.map(([id, k]) => { const it = ITEM(id), m = net(k.rev) - k.cost; return `<tr><td>${it ? esc(nm(it)) : esc(id)}</td><td class="n num">${fmt(k.q)}</td><td class="n num">${money(k.rev, 0)}</td><td class="n num">${money(m, 0)} <small style="color:var(--mute)">${pct(m / (net(k.rev) || 1), 0)}</small></td></tr>`; }).join("") || `<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div></div>
    <div class="card"><div class="ch"><div><h3>${t("eng")}</h3><p class="sub">${t("eng_s")}</p></div></div>
      <div class="quad">${[["stars", "var(--green)"], ["puzz", "var(--blue)"], ["plow", "var(--amber)"], ["dogs", "var(--red)"]].map(([k, c]) => `<div><b style="color:${c}">${t(k)} · ${eng[k].length}</b><small>${t(k + "_s")}</small><p style="margin-top:6px;font-size:12.5px">${eng[k].map(it => esc(nm(it))).join(", ") || "—"}</p></div>`).join("")}</div></div>
  </div>
  <div class="grid g21 mt">
    <div class="card"><div class="ch"><div><h3>${t("hours")}</h3><p class="sub">${t("hours_s")} · ${t(per)}</p></div></div>
      <div class="heat"><span class="h"></span>${Array.from({ length: 13 }, (_, i) => `<span class="h">${i + 11}</span>`).join("")}
      ${s.heat.map((r, di) => `<span class="h">${wd[di]}</span>` + r.slice(11, 24).map((v, hi) => `<span title="${wd[di]} ${hi + 11}:00 · ${v}" style="background:rgba(139,124,255,${(.06 + v / hm * .9).toFixed(2)})"></span>`).join("")).join("")}</div></div>
    <div class="card"><div class="ch"><div><h3>${t("paysplit")} · ${t("cats")}</h3></div></div>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${donut([{ v: s.card, c: "#8b7cff", l: t("card") }, { v: s.cash, c: "#4fd1c5", l: t("cash") }], 96)}
        <div class="legend" style="flex-direction:column;gap:6px"><span><i style="background:#8b7cff"></i>${t("card")} · ${pct(s.card / (s.gross || 1), 0)} · ${money(s.card, 0)}</span><span><i style="background:#4fd1c5"></i>${t("cash")} · ${pct(s.cash / (s.gross || 1), 0)} · ${money(s.cash, 0)}</span></div></div>
      <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px">${catRows.map(([c, v], i) => `<div><div style="display:flex;justify-content:space-between;font-size:12.5px"><span>${esc(nm(catOf(c)))}</span><b class="num">${money(v.rev, 0)}</b></div><div class="bar" style="margin-top:4px"><i style="width:${v.rev / (catRows[0][1].rev || 1) * 100}%;background:${PAL[i % 7]}"></i></div></div>`).join("")}</div></div>
  </div>`;
  lineChart($("#lc"), days, rows, [{ k: "rev", c: "#8b7cff", l: t("sales") }, { k: "cost", c: "#f06ba8", l: t("cost") }]);
  if ($("#reord")) $("#reord").onclick = reorder;
  if (days.length > 1) { const sp = [days.map(d => s.byDay[d]?.rev || 0), days.map(d => s.byDay[d]?.n || 0), days.map(d => { const x = s.byDay[d]; return x && x.rev ? x.cost / net(x.rev) * 100 : 0; }), days.map(d => { const x = s.byDay[d]; return x ? net(x.rev) - x.cost : 0; })];
    $$("#view .g4 .kpi").forEach((el, i) => el.insertAdjacentHTML("beforeend", spark(sp[i], ["#8b7cff", "#4fd1c5", "#f5c451", "#46d68c"][i]))); }
};
function spark(v, c) { const W = 120, H = 30, mx = Math.max(...v), mn = Math.min(...v), k = mx - mn || 1, x = i => i * W / Math.max(1, v.length - 1), y = n => H - 3 - (n - mn) / k * (H - 6);
  const d = v.map((n, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(n).toFixed(1)}`).join(""), id = "sg" + Math.random().toString(36).slice(2, 7);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${W},${H}L0,${H}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`; }
function reorder() { const low = S.ings.filter(g => stockState(g) !== "ok"); if (!low.length) return; go("purchases");
  newPurchase(low.map(g => { const q = r3(Math.max(g.min * 2 - Math.max(0, g.stock), g.min || 1)); return { ing: g.id, qty: q, total: r2(q * g.cost) }; })); }

/* ---- POS ---- */
let cart = {}, posCat = "all", posDisc = 0, posType = "here", posTable = "", posNote = "";
VIEWS.pos = function () {
  const cats = [{ id: "all", name: { ka: t("all"), en: t("all"), fr: t("all") } }, ...S.cats];
  $("#view").innerHTML = `<div class="pos"><div><div class="cats" id="pcats">${cats.map(c => `<button data-c="${c.id}" class="${c.id === posCat ? "on" : ""}">${c.id === "all" ? "" : `<span class="cdot" style="width:8px;height:8px;border-radius:50%;background:${catColor(c.id)}"></span>`}${esc(nm(c))}</button>`).join("")}</div><div class="tiles" id="tiles"></div></div>
    <div class="card cart"><div class="ch"><div><h3>${t("cart")} <span class="num" id="ono" style="color:var(--mute)">#${S.counter}</span></h3></div><button class="r btn sm g" id="clr">${t("clear")}</button></div>
    <div class="seg otype" id="otype">${OT.map(k => `<button data-k="${k}" class="${k === posType ? "on" : ""}">${t("t_" + k)}</button>`).join("")}</div>
    <div class="ometa"><input class="in" id="otable" placeholder="${t("table")}" maxlength="12" inputmode="numeric" value="${esc(posTable)}" ${posType === "here" ? "" : "hidden"}><input class="in" id="onote" placeholder="${t("kitchen_note")}…" maxlength="160" value="${esc(posNote)}"></div>
    <ul class="cl" id="cl"></ul><div id="tots"></div>
    <div class="grid g2" style="margin-top:10px"><button class="btn lg" id="payCard">${t("pay_card")}</button><button class="btn lg g" id="payCash">${t("pay_cash")}</button></div></div></div>
    <div class="mbar hide" id="mbar"><div><small id="mbn"></small><b class="num" id="mbt"></b></div><button class="btn" id="mbgo">${t("cart")} ↓</button></div>`;
  const drawTiles = () => {
    $("#tiles").innerHTML = S.items.filter(i => i.active && (posCat === "all" || i.cat === posCat)).map(i => { const n = canMake(i) - (cart[i.id] || 0); return `<button class="tile ${n < 0 || canMake(i) <= 0 ? "out" : ""}" data-id="${i.id}"><span class="cdot" style="background:${catColor(i.cat)}"></span><b>${esc(nm(i))}</b><span class="p num">${money(i.price)}</span>${cart[i.id] ? `<span class="q">${cart[i.id]}</span>` : ""}${n <= 5 ? `<span class="lo tag ${n <= 0 ? "bad" : "warn"}">${n <= 0 ? t("out") : n + " " + t("left")}</span>` : ""}</button>`; }).join("") || `<p class="empty">—</p>`;
  };
  const drawCart = () => {
    const ids = Object.keys(cart).filter(k => cart[k] > 0 && ITEM(k));
    $("#cl").innerHTML = ids.length ? ids.map(id => { const i = ITEM(id); return `<li><span class="cdot v" style="background:${catColor(i.cat)}"></span><div class="nm"><b>${esc(nm(i))}</b><small class="num">${money(i.price)}</small></div><div class="stepper"><button data-d="-1" data-id="${id}" aria-label="−">−</button><span class="num">${cart[id]}</span><button data-d="1" data-id="${id}" aria-label="+">+</button></div><b class="num" style="width:74px;text-align:right">${money(i.price * cart[id])}</b></li>`; }).join("") : `<li class="empty" style="display:block">${t("empty_cart")}</li>`;
    const sub = ids.reduce((a, id) => a + ITEM(id).price * cart[id], 0), tot = sub * (1 - posDisc / 100), vat = tot - net(tot);
    $("#tots").innerHTML = `<div class="tot" style="margin-top:8px"><span>${t("subtotal")}</span><span class="num">${money(sub)}</span></div>
      <div class="tot"><span>${t("discount")}</span><span class="seg" id="disc">${[0, 5, 10, 15].map(d => `<button data-d="${d}" class="${d === posDisc ? "on" : ""}">${d}%</button>`).join("")}</span></div>
      <div class="tot"><span>${t("vat")} ${S.cfg.vat}% (${t("incl")})</span><span class="num">${money(vat)}</span></div><div class="tot big"><span>${t("total")}</span><span class="num">${money(tot)}</span></div>`;
    $("#payCard").disabled = $("#payCash").disabled = !ids.length;
    const cnt = ids.reduce((a, id) => a + cart[id], 0); $("#mbar").classList.toggle("hide", !cnt); $("#mbn").textContent = `${cnt} × · ${t("total")}`; $("#mbt").textContent = money(tot);
  };
  drawTiles(); drawCart();
  $("#pcats").onclick = e => { const b = e.target.closest("button"); if (!b) return; posCat = b.dataset.c; $$("#pcats button").forEach(x => x.classList.toggle("on", x === b)); drawTiles(); };
  $("#tiles").onclick = e => { const b = e.target.closest(".tile"); if (!b) return; cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1; drawTiles(); drawCart(); };
  $("#cl").onclick = e => { const b = e.target.closest("button[data-d]"); if (!b) return; const id = b.dataset.id; cart[id] = Math.max(0, (cart[id] || 0) + +b.dataset.d); if (!cart[id]) delete cart[id]; drawTiles(); drawCart(); };
  $("#tots").onclick = e => { const b = e.target.closest("#disc button"); if (!b) return; posDisc = +b.dataset.d; drawCart(); };
  $("#clr").onclick = () => { cart = {}; posDisc = 0; posTable = posNote = ""; $("#otable").value = $("#onote").value = ""; drawTiles(); drawCart(); };
  $("#otype").onclick = e => { const b = e.target.closest("button"); if (!b) return; posType = b.dataset.k; $$("#otype button").forEach(x => x.classList.toggle("on", x === b)); $("#otable").hidden = posType !== "here"; };
  $("#otable").oninput = e => posTable = e.target.value; $("#onote").oninput = e => posNote = e.target.value;
  const pay = async method => {
    const ids = Object.keys(cart).filter(k => cart[k] > 0 && ITEM(k)); if (!ids.length) return;
    let o, offline = false;
    const meta = { type: posType, ...(posType === "here" && posTable.trim() ? { table: posTable.trim().slice(0, 12) } : {}), ...(posNote.trim() ? { note: posNote.trim().slice(0, 160) } : {}) };
    const mk = id => ({ id, t: Date.now(), pay: method, disc: posDisc, lines: ids.map(i => [i, cart[i], ITEM(i).price, r2(itemCost(ITEM(i)))]), by: who(), st: "new", ...meta });
    if (!CLOUD) { o = mk(S.counter++); ids.forEach(id => deduct(ITEM(id), cart[id])); S.orders.push(o); save(); }
    else {
      const cid = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), lines = ids.map(id => [id, cart[id]]), at = Date.now();
      document.body.classList.add("busy");
      try { if (queue().some(x => !x.err) || !navigator.onLine) throw Object.assign(new Error("net"), { code: "net" });
        const r = await api("/orders", "POST", { lines, pay: method, disc: posDisc, cid, t: at, ...meta }); merge(r.changes); if (r.counter) S.counter = r.counter; o = r.order; }
      catch (e) {
        if (e.code !== "net") { toast(errMsg(e), "var(--red)"); document.body.classList.remove("busy"); return; }
        const n = (+localStorage.getItem(KEY + "-lc") || 0) + 1; localStorage.setItem(KEY + "-lc", n);
        o = { ...mk("L" + n), t: at, cid, pending: true }; offline = true;
        setQueue([...queue(), { cid, lines, pay: method, disc: posDisc, t: at, ...meta }]); ids.forEach(id => deduct(ITEM(id), cart[id])); S.orders.push(o);
      }
      document.body.classList.remove("busy"); cacheState(true);
    }
    cart = {}; posDisc = 0; posTable = posNote = "";
    receipt(o); $("#otable").value = $("#onote").value = ""; drawTiles(); drawCart(); shell(); $("#ono").textContent = "#" + S.counter;
    offline ? toast(`#${o.id} · ${t("off_saved")}`, "var(--amber)") : toast(`#${o.id} · ${t("paid")} ${money(orderTotal(o))} · ${t("deducted")}`);
    const lowNow = S.ings.filter(g => stockState(g) !== "ok").length; if (lowNow && role !== "cashier") setTimeout(() => toast(`${t("lowstock")}: ${lowNow}`, "var(--amber)"), 400);
  };
  $("#payCard").onclick = () => pay("card"); $("#payCash").onclick = () => pay("cash");
  $("#mbgo").onclick = () => $(".cart").scrollIntoView({ behavior: "smooth" });
  new IntersectionObserver(([en]) => $("#mbar") && $("#mbar").style.setProperty("visibility", en.isIntersecting ? "hidden" : "visible")).observe($(".cart"));
};
function receipt(o) {
  const g = o.lines.reduce((a, [, q, p]) => a + q * p, 0), tot = g * (1 - o.disc / 100);
  const html = `<div class="receipt">${o.void ? `<div class="rvoid">${t("voided")} · ${esc(o.void.reason)}</div>` : ""}<div style="text-align:center"><b>${esc(S.cfg.name)}</b><br>${new Date(o.t).toLocaleString(L("ka-GE", "en-GB", "fr-FR"))}<br>${t("order")} #${esc(o.id)}${o.pending ? ` · ${t("off_tag")}` : ""}<br>${t("t_" + o.type)}${o.table ? ` · ${t("table")} ${esc(o.table)}` : ""}</div><hr>
    ${o.lines.map(([id, q, p]) => `<div class="l"><span>${q} × ${esc(nm(ITEM(id)))}</span><span>${money(q * p)}</span></div>`).join("")}<hr>
    ${o.disc ? `<div class="l"><span>${t("discount")} ${o.disc}%</span><span>−${money(g - tot)}</span></div>` : ""}<div class="l"><span>${t("vat")} ${S.cfg.vat}% (${t("incl")})</span><span>${money(tot - net(tot))}</span></div>
    <div class="l" style="font-weight:700;font-size:15px"><span>${t("total")}</span><span>${money(tot)}</span></div><div class="l"><span>${t(o.pay)}</span><span>${t("paid")}</span></div>${o.note ? `<hr><div>${t("note")}: ${esc(o.note)}</div>` : ""}<hr><div style="text-align:center">${t("thanks")}</div></div>`;
  const canVoid = role !== "cashier" && !o.void && !o.pending;
  dlg(`<h3>${t("receipt")}</h3>${html}<div class="row">${canVoid ? `<button class="btn red" id="rv" style="margin-right:auto">${t("void")}</button>` : ""}<button class="btn g" id="rp">${t("print")}</button><button class="btn" id="rx">${t("close")}</button></div>`, d => {
    $("#rx", d).onclick = () => d.close(); if (canVoid) $("#rv", d).onclick = () => { d.close(); voidOrder(o); }; $("#rp", d).onclick = () => { const pa = $("#printArea"); pa.innerHTML = html; pa.hidden = false; print(); pa.hidden = true; };
  });
}

/* ---- Kitchen display ---- */
let kSeen = null, kSound = localStorage.getItem(KEY + "-ksound") !== "0", kTimer = 0;
const KNEXT = { new: ["prep", "k_start"], prep: ["ready", "k_ready"], ready: ["done", "k_serve"] };
function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.value = 880; g.gain.setValueAtTime(.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(.2, a.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .45); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .5); } catch (_) {} }
VIEWS.kds = function () {
  const from = Date.now() - 12 * 3600e3, open = S.orders.filter(o => o.t >= from && !o.void && KNEXT[o.st]);
  const ids = new Set(open.filter(o => o.st === "new").map(o => String(o.id)));
  if (kSeen && kSound && [...ids].some(i => !kSeen.has(i))) beep(); kSeen = ids;
  $("#topR").innerHTML = `<span class="tag vio">${open.length} ${t("kopen")}</span><label class="ksnd"><input type="checkbox" id="ksnd" ${kSound ? "checked" : ""}> ${t("sound")}</label>`;
  const card = o => { const age = Math.max(0, Math.floor((Date.now() - o.t) / 60000)), nx = KNEXT[o.st];
    return `<article class="kcard ${age >= 15 ? "late" : age >= 8 ? "warm" : ""}" data-id="${esc(o.id)}"><div class="kh"><b class="num">#${esc(o.id)}</b><span class="tag ${o.type === "here" ? "vio" : o.type === "away" ? "info" : "warn"}">${t("t_" + o.type)}${o.table ? ` · ${esc(o.table)}` : ""}</span><span class="age num">${age}′</span></div>
      <ul>${o.lines.map(([id, q]) => { const it = ITEM(id), subs = it ? it.recipe.filter(l => l.item).map(l => nm(ITEM(l.item))) : []; return `<li><b class="num">${q}×</b><span>${esc(nm(it))}${subs.length ? `<small>${subs.map(esc).join(" + ")}</small>` : ""}</span></li>`; }).join("")}</ul>
      ${o.note ? `<p class="knote">${esc(o.note)}</p>` : ""}${o.pending ? `<span class="tag warn">${t("off_tag")}</span>` : `<button class="btn ${o.st === "ready" ? "g" : ""}" data-next="${nx[0]}">${t(nx[1])} →</button>`}</article>`; };
  $("#view").innerHTML = `<div class="kds">${["new", "prep", "ready"].map(c => { const list = open.filter(o => o.st === c).sort((x, y) => x.t - y.t);
    return `<section class="kcol k-${c}"><header><i></i><b>${t("st_" + c)}</b><span class="num">${list.length}</span></header><div class="klist">${list.map(card).join("") || `<p class="empty">—</p>`}</div></section>`; }).join("")}</div>${open.length ? "" : `<p class="note" style="text-align:center;margin-top:14px">${t("knone")}</p>`}`;
  $("#ksnd").onchange = e => { kSound = e.target.checked; localStorage.setItem(KEY + "-ksound", kSound ? "1" : "0"); if (kSound) beep(); };
  $(".kds").onclick = e => { const b = e.target.closest("[data-next]"); if (!b) return; const o = S.orders.find(x => String(x.id) === b.closest(".kcard").dataset.id); if (o) setStatus(o, b.dataset.next); };
  clearInterval(kTimer); kTimer = setInterval(() => { if (page !== "kds") return clearInterval(kTimer); if (!$("#dlg").open && !$("#drawer").classList.contains("open")) rerender(); }, 30000);
};
function setStatus(o, st) { run(() => { o.st = st; }, "POST", "/orders/status/" + o.id, { st }).then(() => { if (page === "kds") rerender(); }, () => {}); }
function addLog(act, d) { if (!CLOUD) (S.logs ||= []).push({ id: uid("l"), t: Date.now(), by: who(), role, act, d }); }
function voidOrder(o) {
  if (!o || o.void || o.pending || role === "cashier") return;
  dlg(`<h3>${t("void")} #${esc(o.id)} · ${money(orderTotal(o))}</h3><p class="note">${t("void_confirm")}</p>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px"><label class="f">${t("void_reason")}<select class="in" id="vr">${["v_mistake", "v_return", "v_quality", "v_other"].map(r => `<option value="${r}">${t(r)}</option>`).join("")}</select></label><label class="f">${t("note")}<input class="in" id="vn" maxlength="100"></label></div>
    <div class="row"><button class="btn g" id="vx">${t("cancel")}</button><button class="btn red" id="vok">${t("void")}</button></div>`, d => {
    $("#vx", d).onclick = () => d.close();
    $("#vok", d).onclick = () => { const extra = $("#vn", d).value.trim(), reason = (t($("#vr", d).value) + (extra ? " · " + extra : "")).slice(0, 120);
      run(() => { const back = {}; for (const [id, q] of o.lines) needs(ITEM(id), q, back); for (const id in back) { const g = ING(id); if (g) g.stock = r3(g.stock + back[id]); } o.void = { by: who(), t: Date.now(), reason }; o.st = "done"; addLog("void", `#${o.id} · ${r2(orderTotal(o))} · ${reason}`); },
        "POST", "/orders/void/" + o.id, { reason }).then(() => { d.close(); toast(`#${o.id} · ${t("voided")}`, "var(--amber)"); rerender(); }, () => {}); };
  });
}
function zreport() {
  const [a, b] = range("today"), all = S.orders.filter(o => o.t >= +a && o.t <= +b), s = stats(a, b), vo = all.filter(o => o.void);
  const disc = s.o.reduce((x, o) => x + o.lines.reduce((y, [, q, p]) => y + q * p, 0) * o.disc / 100, 0), byType = {}; s.o.forEach(o => byType[o.type] = (byType[o.type] || 0) + orderTotal(o));
  const l = (k, v) => `<div class="l"><span>${k}</span><span>${v}</span></div>`;
  const html = `<div class="receipt"><div style="text-align:center"><b>${esc(S.cfg.name)}</b><br>${t("z_title")}<br>${new Date().toLocaleString(L("ka-GE", "en-GB", "fr-FR"))}</div><hr>
    ${l(t("orders"), fmt(s.n))}${l(t("grossrev"), money(s.gross))}${l(t("vat") + " " + S.cfg.vat + "%", money(s.vatOut))}${l(t("netrev"), money(s.netRev))}<hr>
    ${l(t("card"), money(s.card))}${l(t("cash"), money(s.cash))}<hr>${OT.map(k => l(t("t_" + k), money(byType[k] || 0))).join("")}<hr>
    ${l(t("z_disc"), "−" + money(disc))}${l(t("z_refunds") + " (" + vo.length + ")", "−" + money(vo.reduce((x, o) => x + orderTotal(o), 0)))}<hr>${l(t("cash") + " · " + t("drawer"), money(s.cash))}<hr><div style="text-align:center">${esc(who())}</div></div>`;
  dlg(`<h3>${t("zreport")}</h3>${html}<div class="row"><button class="btn g" id="zp">${t("print")}</button><button class="btn" id="zx">${t("close")}</button></div>`, d => {
    $("#zx", d).onclick = () => d.close(); $("#zp", d).onclick = () => { const pa = $("#printArea"); pa.innerHTML = html; pa.hidden = false; print(); pa.hidden = true; }; });
}

/* ---- Orders (owner, manager) ---- */
let ordPer = "today", ordQ = "", ordF = "all";
VIEWS.orders = function () {
  $("#topR").innerHTML = `<div class="seg" id="oper">${["today", "d7", "d30"].map(k => `<button data-k="${k}" class="${k === ordPer ? "on" : ""}">${t(k)}</button>`).join("")}</div>`;
  const [a, b] = range(ordPer), all = S.orders.filter(o => o.t >= +a && o.t <= +b), vo = all.filter(o => o.void), live = all.filter(o => !o.void);
  const rev = live.reduce((x, o) => x + orderTotal(o), 0);
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("orders")}</div><div class="v num">${fmt(live.length)}</div><small>${t("avgcheck")}: ${money(live.length ? rev / live.length : 0)}</small></div>
    <div class="card kpi"><div class="lab">${t("revenue")}</div><div class="v num">${money(rev, 0)}</div></div>
    <div class="card kpi"><div class="lab">${t("refunds")}</div><div class="v num" style="color:${vo.length ? "var(--red)" : "inherit"}">${fmt(vo.length)}</div><small>${money(vo.reduce((x, o) => x + orderTotal(o), 0))}</small></div>
    <div class="card kpi"><div class="lab">${t("kds")}</div><div class="v num">${fmt(all.filter(o => !o.void && KNEXT[o.st]).length)}</div><small>${t("kopen")}</small></div></div>
    <div class="card mt"><div class="ch"><label class="search">${SI}<input id="oq" placeholder="# / ${t("item")}" value="${esc(ordQ)}"></label><div class="seg" id="of">${[["all", "all_orders"], ["void", "refunds"]].map(([k, l]) => `<button data-k="${k}" class="${k === ordF ? "on" : ""}">${t(l)}</button>`).join("")}</div></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>#</th><th>${t("time")}</th><th>${t("status")}</th><th>${t("items")}</th><th></th><th class="n">${t("total")}</th><th></th></tr></thead><tbody id="ot"></tbody></table></div></div>`;
  const draw = () => { const q = ordQ.trim().toLowerCase(), list = all.filter(o => (ordF === "all" || o.void) && (!q || String(o.id).includes(q) || o.lines.some(([id]) => nm(ITEM(id)).toLowerCase().includes(q)))).reverse().slice(0, 300);
    $("#ot").innerHTML = list.map(o => `<tr class="click${o.void ? " voidrow" : ""}" data-id="${esc(o.id)}"><td class="num"><b>${esc(o.id)}</b></td><td class="num" style="color:var(--mute)">${new Date(o.t).toLocaleString(loc(), ordPer === "today" ? { timeStyle: "short" } : { dateStyle: "short", timeStyle: "short" })}</td>
      <td>${o.void ? `<span class="tag bad">${t("voided")}</span>` : `<span class="tag ${o.st === "done" ? "mutet" : o.st === "ready" ? "ok" : o.st === "prep" ? "warn" : "info"}">${t("st_" + o.st)}</span>`} <small style="color:var(--mute)">${t("t_" + o.type)}${o.table ? " · " + esc(o.table) : ""}</small></td>
      <td style="white-space:normal;min-width:200px">${o.lines.map(([id, q]) => q + "× " + esc(nm(ITEM(id)))).join(", ")}</td><td><span class="tag ${o.pay === "card" ? "vio" : "ok"}">${t(o.pay)}</span></td><td class="n num"><b>${money(orderTotal(o))}</b></td>
      <td>${!o.void && !o.pending ? `<button class="btn sm g" data-v="1">${t("void")}</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="empty">${t("noresults")}</td></tr>`; };
  draw();
  $("#oper").onclick = e => { const bt = e.target.closest("button"); if (!bt) return; ordPer = bt.dataset.k; rerender(); };
  $("#of").onclick = e => { const bt = e.target.closest("button"); if (!bt) return; ordF = bt.dataset.k; $$("#of button").forEach(x => x.classList.toggle("on", x === bt)); draw(); };
  $("#oq").oninput = e => { ordQ = e.target.value; draw(); };
  $("#ot").onclick = e => { const tr = e.target.closest("tr[data-id]"); if (!tr) return; const o = S.orders.find(x => String(x.id) === tr.dataset.id); if (!o) return; if (e.target.closest("[data-v]")) voidOrder(o); else receipt(o); };
};

/* ---- Command palette (Ctrl/Cmd + K) ---- */
function palette() {
  let el = $("#cmdk"); if (!el) { el = document.createElement("dialog"); el.id = "cmdk"; document.body.append(el); }
  const pages = ROLE[role].map(p => ({ k: "p", id: p, l: t(p), s: t(SUB[p]) }));
  const items = ROLE[role].includes("menu") ? S.items.map(i => ({ k: "i", id: i.id, l: nm(i), s: `${t("item")} · ${money(i.price)}` })) : role === "cashier" ? S.items.filter(i => i.active).map(i => ({ k: "c", id: i.id, l: nm(i), s: `${t("pos")} · ${money(i.price)}` })) : [];
  const ings = ROLE[role].includes("stock") ? S.ings.map(g => ({ k: "g", id: g.id, l: nm(g), s: `${t("ingredient")} · ${fmt(g.stock, g.unit === "pcs" ? 0 : 2)} ${g.unit}` })) : [];
  const all = [...pages, ...items, ...ings]; let sel = 0, res = all.slice(0, 9);
  el.innerHTML = `<div class="ck"><label class="search ckq">${SI}<input id="ckq" placeholder="${t("jump")}" autocomplete="off"><kbd>Esc</kbd></label><ul id="ckl" role="listbox"></ul></div>`;
  const draw = () => { $("#ckl", el).innerHTML = res.map((r, i) => `<li role="option" class="${i === sel ? "on" : ""}" data-i="${i}"><span class="ckk ${r.k}">${r.k === "p" ? ico(r.id) : r.k === "g" ? ico("stock") : ico("menu")}</span><span><b>${esc(r.l)}</b><small>${esc(r.s)}</small></span></li>`).join("") || `<li class="empty">${t("noresults")}</li>`; };
  const pick = r => { el.close(); if (!r) return; if (r.k === "p") go(r.id); if (r.k === "i") { go("menu"); editItem(ITEM(r.id)); } if (r.k === "g") { go("stock"); editIng(ING(r.id)); } if (r.k === "c") { cart[r.id] = (cart[r.id] || 0) + 1; go("pos"); } };
  draw(); el.showModal(); const q = $("#ckq", el); q.focus();
  q.oninput = () => { const v = q.value.trim().toLowerCase(); sel = 0; res = (v ? all.filter(r => r.l.toLowerCase().includes(v) || r.s.toLowerCase().includes(v)) : all).slice(0, 9); draw(); };
  q.onkeydown = e => { if (e.key === "ArrowDown") { sel = Math.min(res.length - 1, sel + 1); draw(); e.preventDefault(); } if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } if (e.key === "Enter") pick(res[sel]); };
  $("#ckl", el).onclick = e => { const li = e.target.closest("li[data-i]"); if (li) pick(res[+li.dataset.i]); };
  el.onclick = e => { if (e.target === el) el.close(); };
}
document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && S && $("#authv").hidden) { e.preventDefault(); palette(); } });

/* ---- Shift (cashier) ---- */
VIEWS.shift = function () {
  const [a, b] = range("today"), s = stats(a, b), list = S.orders.filter(o => o.t >= +a && o.t <= +b).reverse();
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("orders")}</div><div class="v num">${s.n}</div></div><div class="card kpi"><div class="lab">${t("revenue")}</div><div class="v num">${money(s.gross, 0)}</div></div>
    <div class="card kpi"><div class="lab">${t("cash")}</div><div class="v num">${money(s.cash)}</div><small>${t("drawer")}</small></div><div class="card kpi"><div class="lab">${t("card")}</div><div class="v num">${money(s.card)}</div></div></div>
    <div class="card mt"><div class="ch"><h3>${t("myorders")}</h3></div><div class="scroll"><table class="tbl"><thead><tr><th>#</th><th>${t("time")}</th><th>${t("items")}</th><th></th><th class="n">${t("total")}</th></tr></thead><tbody>
    ${list.slice(0, 80).map(o => `<tr class="click" data-id="${o.id}"><td class="num">${o.id}</td><td class="num">${new Date(o.t).toTimeString().slice(0, 5)}</td><td style="white-space:normal">${o.lines.map(([id, q]) => q + "× " + esc(nm(ITEM(id)))).join(", ")}</td><td>${o.void ? `<span class="tag bad">${t("voided")}</span> ` : ""}<span class="tag ${o.pay === "card" ? "vio" : "ok"}">${t(o.pay)}</span>${o.pending ? ` <span class="tag warn">${t("off_tag")}${(queue().find(q => q.cid === o.cid) || {}).err ? " · " + t("q_err") : ""}</span>` : o.offline ? ` <span class="tag mutet">${t("off_tag")}</span>` : ""}</td><td class="n num">${money(orderTotal(o))}</td></tr>`).join("") || `<tr><td colspan="5" class="empty">${t("nosales")}</td></tr>`}</tbody></table></div></div>`;
  $("#topR").innerHTML = `${CLOUD && queue().length ? `<span class="tag warn">${queue().length} ${t("queued")}</span><button class="btn sm" id="sendNow">${t("sendnow")}</button>` : ""}<button class="btn g" id="zrep">${t("zreport")}</button>`;
  if ($("#sendNow")) $("#sendNow").onclick = () => flush(); $("#zrep").onclick = zreport;
  $("#view tbody").onclick = e => { const tr = e.target.closest("tr[data-id]"); if (tr) receipt(S.orders.find(o => o.id == tr.dataset.id)); };
};

/* ---- Menu & recipes ---- */
let menuQ = "", menuCat = "all";
VIEWS.menu = function () {
  $("#topR").innerHTML = `<button class="btn" id="newItem">${t("newitem")}</button>`;
  const s30 = stats(...range("d30")), tg = S.cfg.target / 100;
  $("#view").innerHTML = `<div class="card"><div class="ch"><label class="search">${SI}<input id="mq" placeholder="${t("search")}" value="${esc(menuQ)}"></label>
    <div class="seg" id="mcat" style="overflow-x:auto;max-width:100%"><button data-c="all" class="${menuCat === "all" ? "on" : ""}">${t("all")}</button>${S.cats.map(c => `<button data-c="${c.id}" class="${menuCat === c.id ? "on" : ""}">${esc(nm(c))}</button>`).join("")}</div></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>${t("item")}</th><th>${t("category")}</th><th class="n">${t("price")}</th><th class="n">${t("cost")}</th><th class="n">${t("fcp")}</th><th class="n">${t("margin")}</th><th class="n">${t("sold30")}</th></tr></thead><tbody id="mt"></tbody></table></div>
    <p class="note" style="margin-top:10px">${L(`Food cost % = პორციის თვითღირებულება ÷ ფასი დღგ-ს გარეშე. სამიზნე: ${S.cfg.target}%. ღირებულებაში შედის ინგრედიენტების დანაკარგიც (გაწმენდა, შემცირება მოხარშვისას). დააჭირე პროდუქტს რეცეპტის სანახავად.`, `Food cost % = portion cost ÷ price excl. VAT. Target: ${S.cfg.target}%. Costs include ingredient waste (trimming, cooking loss). Click an item to open its recipe.`, `Food cost % = coût de la portion ÷ prix HT. Objectif : ${S.cfg.target} %. Le coût inclut les pertes des ingrédients (parage, cuisson). Cliquez sur un produit pour ouvrir sa recette.`)}</p></div>`;
  const draw = () => {
    const list = S.items.filter(i => (menuCat === "all" || i.cat === menuCat) && nm(i).toLowerCase().includes(menuQ));
    $("#mt").innerHTML = list.map(i => { const c = itemCost(i), np = net(i.price), f = np ? c / np : 0; return `<tr class="click" data-id="${i.id}"><td>${esc(nm(i))} ${i.active ? "" : `<span class="tag mutet">off</span>`}</td><td style="color:var(--mute)">${esc(nm(catOf(i.cat)))}</td><td class="n num">${money(i.price)}</td><td class="n num">${money(c)}</td>
      <td class="n"><span class="tag ${f <= tg ? "ok" : f <= tg + .05 ? "warn" : "bad"}">${pct(f)}</span></td><td class="n num">${money(np - c)}</td><td class="n num">${fmt(s30.per[i.id]?.q || 0)}</td></tr>`; }).join("") || `<tr><td colspan="7" class="empty">${t("noresults")}</td></tr>`;
  };
  draw();
  $("#mq").oninput = e => { menuQ = e.target.value.toLowerCase(); draw(); };
  $("#mcat").onclick = e => { const b = e.target.closest("button"); if (!b) return; menuCat = b.dataset.c; $$("#mcat button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#mt").onclick = e => { const tr = e.target.closest("tr[data-id]"); if (tr) editItem(ITEM(tr.dataset.id)); };
  $("#newItem").onclick = () => editItem(null);
};
function editItem(orig) {
  const it = orig ? JSON.parse(JSON.stringify(orig)) : { id: uid("i"), cat: S.cats[0]?.id || "", em: "", name: { ka: "", en: "", fr: "" }, price: 0, pack: 0, recipe: [], active: true };
  const ingOpts = sel => S.ings.slice().sort((a, b) => nm(a).localeCompare(nm(b))).map(g => `<option value="${g.id}" ${g.id === sel ? "selected" : ""}>${esc(nm(g))}</option>`).join("");
  const itemOpts = sel => S.items.filter(x => x.id !== it.id && !x.recipe.some(l => l.item)).map(x => `<option value="${x.id}" ${x.id === sel ? "selected" : ""}>${esc(nm(x))}</option>`).join("");
  openDrawer(`<header><h3>${orig ? esc(nm(orig)) : t("newitem").replace("+ ", "")}</h3><button class="btn g sm" style="margin-left:auto" id="dx" aria-label="${t("close")}">${XI}</button></header>
    <div class="body"><div class="fr"><label class="f">${t("name")} (KA)<input class="in" id="fnka" value="${esc(it.name.ka)}"></label><label class="f">${t("name")} (EN)<input class="in" id="fnen" value="${esc(it.name.en)}"></label><label class="f">${t("name")} (FR)<input class="in" id="fnfr" value="${esc(it.name.fr || "")}"></label></div>
    <div class="fr"><label class="f">${t("category")}<select class="in" id="fcat">${S.cats.map(c => `<option value="${c.id}" ${c.id === it.cat ? "selected" : ""}>${esc(nm(c))}</option>`).join("")}</select></label>
      <label class="f">${t("price")} (${CUR[S.cfg.cur]}, ${L("დღგ-ით", "incl. VAT", "TTC")})<input class="in num" id="fprice" type="number" step="0.1" min="0" value="${it.price}"></label></div>
    <label style="display:flex;gap:8px;align-items:center;font-size:13px"><input type="checkbox" id="fact" ${it.active ? "checked" : ""}> ${t("active")}</label>
    <div><div class="ch" style="margin-bottom:8px"><h3>${t("recipe")}</h3><div class="r"><button class="btn sm g" id="addL">${t("addline")}</button><button class="btn sm g" id="addS">${t("addsub")}</button></div></div><div id="lines" style="display:flex;flex-direction:column;gap:6px"></div>
      <div class="rl" style="margin-top:8px"><span style="font-size:13px">${t("pack")}</span><input class="in num" id="fpack" type="number" step="0.05" min="0" value="${it.pack || 0}"><span class="u">${CUR[S.cfg.cur]}</span><span></span><span></span></div></div>
    <div id="costv"></div></div>
    <footer>${orig ? `<button class="btn red" id="fdel" style="margin-right:auto">${t("del")}</button>` : ""}<button class="btn g" id="fcan">${t("cancel")}</button><button class="btn" id="fsave">${t("save")}</button></footer>`, d => {
    const drawCost = () => {
      it.price = +$("#fprice", d).value || 0; it.pack = +$("#fpack", d).value || 0;
      const c = itemCost(it), np = net(it.price), f = np ? c / np : 0, sug = Math.ceil(c / (S.cfg.target / 100) * (1 + S.cfg.vat / 100) * 10) / 10, tg = S.cfg.target / 100;
      const parts = it.recipe.map(l => ({ l: l.item ? nm(ITEM(l.item)) : nm(ING(l.ing)), v: lineCostOf(l) })).concat(it.pack ? [{ l: t("pack"), v: it.pack }] : []).filter(p => p.v > 0).sort((a, b) => b.v - a.v);
      $("#costv", d).innerHTML = `<div class="card" style="animation:none"><h3 style="margin-bottom:10px">${t("breakdown")}</h3><div class="costbox">
        <div><small>${t("portioncost")}</small><b class="num">${money(c)}</b></div><div><small>${t("netprice")}</small><b class="num">${money(np)}</b></div>
        <div><small>${t("fcp")}</small><b class="num" style="color:${f <= tg ? "var(--green)" : f <= tg + .05 ? "var(--amber)" : "var(--red)"}">${pct(f)}</b><small>${f <= tg ? t("target_hit") : t("target_miss")}</small></div>
        <div><small>${t("margin")}</small><b class="num">${money(np - c)}</b></div></div>
        ${parts.length ? `<div class="stack" style="margin:12px 0 8px">${parts.map((p, i) => `<i title="${esc(p.l)} · ${money(p.v)}" style="flex:${p.v};background:${PAL[i % 7]}"></i>`).join("")}</div>
        <div class="legend">${parts.slice(0, 7).map((p, i) => `<span><i style="background:${PAL[i % 7]}"></i>${esc(p.l)} ${pct(p.v / (c || 1), 0)}</span>`).join("")}</div>` : ""}
        <p class="note" style="margin-top:10px">${t("suggested")} (${t("target")} ${S.cfg.target}%): <b class="num" style="color:#fff">${money(sug)}</b> <button class="btn sm g" id="useSug" style="margin-left:6px">${t("use")}</button></p></div>`;
      $("#useSug", d).onclick = () => { $("#fprice", d).value = sug.toFixed(2); drawCost(); };
    };
    const drawLines = () => {
      $("#lines", d).innerHTML = it.recipe.map((l, i) => { const g = l.ing ? ING(l.ing) : null;
        return `<div class="rl" data-i="${i}">${l.item ? `<select class="in" data-k="item">${itemOpts(l.item)}</select>` : `<select class="in" data-k="ing">${ingOpts(l.ing)}</select>`}
        <input class="in num" data-k="qty" type="number" step="any" min="0" value="${l.qty}"><span class="u">${l.item ? "×" : lineUnit(g?.unit)}</span><span class="c num">${money(lineCostOf(l))}</span><button class="btn sm g" data-k="rm" aria-label="${t("del")}">${XI}</button></div>`; }).join("") || `<p class="note">${L("დაამატე ინგრედიენტები — ღირებულება ავტომატურად დაითვლება.", "Add ingredients — the cost is calculated automatically.", "Ajoutez les ingrédients — le coût se calcule automatiquement.")}</p>`;
      drawCost();
    };
    drawLines();
    $("#lines", d).addEventListener("input", e => { const row = e.target.closest(".rl"); if (!row) return; const l = it.recipe[+row.dataset.i], k = e.target.dataset.k;
      if (k === "qty") { l.qty = +e.target.value || 0; row.querySelector(".c").textContent = money(lineCostOf(l)); drawCost(); } });
    $("#lines", d).addEventListener("change", e => { const row = e.target.closest(".rl"); if (!row) return; const l = it.recipe[+row.dataset.i], k = e.target.dataset.k;
      if (k === "ing") l.ing = e.target.value; if (k === "item") l.item = e.target.value; if (k === "ing" || k === "item") drawLines(); });
    $("#lines", d).addEventListener("click", e => { const b = e.target.closest("[data-k=rm]"); if (!b) return; it.recipe.splice(+b.closest(".rl").dataset.i, 1); drawLines(); });
    $("#addL", d).onclick = () => { if (!S.ings.length) return toast(t("newing"), "var(--amber)"); it.recipe.push({ ing: S.ings[0].id, qty: 0 }); drawLines(); $$("#lines .rl select", d).pop()?.focus(); };
    $("#addS", d).onclick = () => { const f = S.items.find(x => x.id !== it.id && !x.recipe.some(l => l.item)); if (f) { it.recipe.push({ item: f.id, qty: 1 }); drawLines(); } };
    $("#fprice", d).oninput = drawCost; $("#fpack", d).oninput = drawCost;
    $("#dx", d).onclick = $("#fcan", d).onclick = closeDrawer;
    $("#fsave", d).onclick = () => {
      it.name = { ka: $("#fnka", d).value.trim(), en: $("#fnen", d).value.trim(), fr: $("#fnfr", d).value.trim() }; if (!it.name.ka && !it.name.en && !it.name.fr) return toast(t("required"), "var(--red)");
      it.name.en ||= it.name.fr || it.name.ka; it.name.ka ||= it.name.en; it.name.fr ||= it.name.en;
      it.cat = $("#fcat", d).value; it.active = $("#fact", d).checked; it.price = +$("#fprice", d).value || 0; it.pack = +$("#fpack", d).value || 0;
      if (it.price <= 0) return toast(t("price_gt0"), "var(--red)");
      it.recipe = it.recipe.filter(l => l.qty > 0);
      run(() => { const i = S.items.findIndex(x => x.id === it.id); if (i >= 0 && S.items[i].price !== it.price) addLog("price", `${nm(it)} · ${S.items[i].price} → ${it.price}`); if (i < 0) addLog("item_new", `${nm(it)} · ${it.price}`); i >= 0 ? S.items[i] = it : S.items.push(it); }, "PUT", "/ent/item/" + it.id, { json: it }).then(() => { closeDrawer(); toast(`${nm(it)} · ${t("saved")}`); rerender(); }, () => {});
    };
    if (orig) $("#fdel", d).onclick = () => { if (S.items.some(x => x.recipe.some(l => l.item === orig.id))) return toast(t("inuse"), "var(--red)"); if (!confirm(t("sure"))) return; run(() => { S.items = S.items.filter(x => x.id !== orig.id); }, "DELETE", "/ent/item/" + orig.id).then(() => { closeDrawer(); rerender(); }, () => {}); };
  });
}

/* ---- Inventory ---- */
let stockQ = "", onlyLow = false;
VIEWS.stock = function () {
  $("#topR").innerHTML = `<button class="btn g" id="takeBtn">${t("stocktake")}</button><button class="btn" id="newIng">${t("newing")}</button>`;
  const val = S.ings.reduce((a, g) => a + Math.max(0, g.stock) * g.cost, 0);
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("stockvalue")}</div><div class="v num">${money(val, 0)}</div></div>
    <div class="card kpi"><div class="lab">${t("ingredient")}</div><div class="v num">${S.ings.length}</div></div>
    <div class="card kpi"><div class="lab">${t("low")}</div><div class="v num" style="color:var(--amber)">${S.ings.filter(g => stockState(g) === "low").length}</div></div>
    <div class="card kpi"><div class="lab">${t("out")}</div><div class="v num" style="color:var(--red)">${S.ings.filter(g => stockState(g) === "out").length}</div></div></div>
    <div class="card mt"><div class="ch"><label class="search">${SI}<input id="sq" placeholder="${t("search")}" value="${esc(stockQ)}"></label><label style="display:flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" id="olow" ${onlyLow ? "checked" : ""}> ${t("onlylow")}</label></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>${t("ingredient")}</th><th>${t("supplier")}</th><th class="n">${t("unitcost")}</th><th class="n">${t("wastepct")}</th><th class="n">${t("effcost")}</th><th class="n">${t("instock")}</th><th class="n">${t("minst")}</th><th class="n">${t("value")}</th><th>${t("status")}</th><th></th></tr></thead><tbody id="st"></tbody></table></div></div>`;
  const draw = () => { $("#st").innerHTML = S.ings.filter(g => nm(g).toLowerCase().includes(stockQ) && (!onlyLow || stockState(g) !== "ok")).sort((a, b) => nm(a).localeCompare(nm(b))).map(g => { const st = stockState(g), dd = g.unit === "pcs" ? 0 : 2;
    return `<tr data-id="${g.id}"><td class="click" data-a="edit"><b>${esc(nm(g))}</b></td><td style="color:var(--mute)">${esc(g.sup || "")}</td><td class="n num">${money(g.cost)}/${g.unit}</td><td class="n num">${g.waste || 0}%</td><td class="n num">${money(effCost(g))}</td>
      <td class="n num"><b>${fmt(g.stock, dd)}</b> ${g.unit}</td><td class="n num" style="color:var(--mute)">${fmt(g.min, dd)}</td><td class="n num">${money(Math.max(0, g.stock) * g.cost)}</td>
      <td><span class="tag ${st === "ok" ? "ok" : st === "low" ? "warn" : "bad"}">${t(st)}</span></td><td><div style="display:flex;gap:5px"><button class="btn sm g" data-a="recv">+ ${t("receive")}</button><button class="btn sm g" data-a="wo">− ${t("writeoff")}</button></div></td></tr>`; }).join("") || `<tr><td colspan="10" class="empty">${t("noresults")}</td></tr>`; };
  draw();
  $("#sq").oninput = e => { stockQ = e.target.value.toLowerCase(); draw(); };
  $("#olow").onchange = e => { onlyLow = e.target.checked; draw(); };
  $("#st").onclick = e => { const a = e.target.closest("[data-a]"); if (!a) return; const g = ING(a.closest("tr").dataset.id);
    if (a.dataset.a === "edit") editIng(g); if (a.dataset.a === "recv") newPurchase(g.id); if (a.dataset.a === "wo") writeOff(g.id); };
  $("#newIng").onclick = () => editIng(null);
  $("#takeBtn").onclick = stocktake;
};
function editIng(orig) {
  const g = orig ? { ...orig, name: { ...orig.name } } : { id: uid("g"), name: { ka: "", en: "", fr: "" }, unit: "kg", cost: 0, waste: 0, stock: 0, min: 0, sup: "" };
  dlg(`<h3>${orig ? esc(nm(orig)) : t("newing").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px">
    <div class="fr"><label class="f">${t("name")} (KA)<input class="in" id="gka" value="${esc(g.name.ka)}"></label><label class="f">${t("name")} (EN)<input class="in" id="gen" value="${esc(g.name.en)}"></label><label class="f">${t("name")} (FR)<input class="in" id="gfr" value="${esc(g.name.fr || "")}"></label></div>
    <div class="fr"><label class="f">${t("unit")}<select class="in" id="gu">${["kg", "l", "pcs"].map(u => `<option ${u === g.unit ? "selected" : ""}>${u}</option>`).join("")}</select></label><label class="f">${t("unitcost")} (${CUR[S.cfg.cur]})<input class="in num" id="gc" type="number" step="0.01" min="0" value="${g.cost}"></label><label class="f">${t("wastepct")}<input class="in num" id="gw" type="number" step="1" min="0" max="90" value="${g.waste}"></label></div>
    <div class="fr"><label class="f">${t("instock")}<input class="in num" id="gs" type="number" step="any" value="${g.stock}" ${orig ? "disabled" : ""}></label><label class="f">${t("minst")}<input class="in num" id="gm" type="number" step="any" min="0" value="${g.min}"></label><label class="f">${t("supplier")}<input class="in" id="gsup" value="${esc(g.sup)}"></label></div>
    ${orig ? `<p class="note">${L("მარაგი იცვლება შესყიდვით, ჩამოწერით ან ინვენტარიზაციით — ასე ისტორია არ იკარგება.", "Stock changes through purchases, waste or stocktake, so the history stays intact.", "Le stock change via les achats, les pertes ou l'inventaire : l'historique reste intact.")}</p>` : ""}</div>
    <div class="row">${orig ? `<button class="btn red" id="gdel" style="margin-right:auto">${t("del")}</button>` : ""}<button class="btn g" id="gx">${t("cancel")}</button><button class="btn" id="gok">${t("save")}</button></div>`, d => {
    $("#gx", d).onclick = () => d.close();
    $("#gok", d).onclick = () => { g.name = { ka: $("#gka", d).value.trim(), en: $("#gen", d).value.trim(), fr: $("#gfr", d).value.trim() }; if (!g.name.ka && !g.name.en && !g.name.fr) return toast(t("required"), "var(--red)"); g.name.en ||= g.name.fr || g.name.ka; g.name.ka ||= g.name.en; g.name.fr ||= g.name.en;
      g.unit = $("#gu", d).value; g.cost = +$("#gc", d).value || 0; g.waste = Math.min(90, Math.max(0, +$("#gw", d).value || 0)); if (!orig) g.stock = +$("#gs", d).value || 0; g.min = +$("#gm", d).value || 0; g.sup = $("#gsup", d).value.trim();
      run(() => { const i = S.ings.findIndex(x => x.id === g.id); i >= 0 ? S.ings[i] = g : S.ings.push(g); }, "PUT", "/ent/ing/" + g.id, { json: g }).then(() => { d.close(); toast(`${nm(g)} · ${t("saved")}`); rerender(); }, () => {}); };
    if (orig) $("#gdel", d).onclick = () => { if (S.items.some(x => x.recipe.some(l => l.ing === orig.id))) return toast(t("inuse"), "var(--red)"); if (!confirm(t("sure"))) return; run(() => { S.ings = S.ings.filter(x => x.id !== orig.id); }, "DELETE", "/ent/ing/" + orig.id).then(() => { d.close(); rerender(); }, () => {}); };
  });
}
function stocktake() {
  openDrawer(`<header><h3>${t("stocktake")}</h3><button class="btn g sm" style="margin-left:auto" id="dx">${XI}</button></header><div class="body"><p class="note">${L("ჩაწერე რეალურად დათვლილი რაოდენობა. ნაკლებობა გატარდება როგორც დანაკარგი, ცარიელი ველი არ შეიცვლება.", "Enter what you actually counted. Shortfalls are booked as loss; empty fields stay unchanged.", "Saisissez ce que vous avez réellement compté. Les manques sont enregistrés comme pertes ; les champs vides ne changent pas.")}</p>
    <div class="scroll"><table class="tbl"><thead><tr><th>${t("ingredient")}</th><th class="n">${t("instock")}</th><th class="n">${t("counted")}</th><th class="n">${t("variance")}</th></tr></thead><tbody>${S.ings.slice().sort((a, b) => nm(a).localeCompare(nm(b))).map(g => `<tr data-id="${g.id}"><td>${esc(nm(g))}</td><td class="n num">${fmt(g.stock, 2)} ${g.unit}</td><td class="n"><input class="in num" type="number" step="any" style="width:90px;text-align:right" placeholder="${fmt(g.stock, 2)}"></td><td class="n num v">—</td></tr>`).join("")}</tbody></table></div></div>
    <footer><span class="num" id="tv" style="margin-right:auto;align-self:center"></span><button class="btn g" id="tc">${t("cancel")}</button><button class="btn" id="ta">${t("apply")}</button></footer>`, d => {
    const calc = () => { let tv = 0; $$("tbody tr", d).forEach(tr => { const g = ING(tr.dataset.id), v = tr.querySelector("input").value; if (v === "") { tr.querySelector(".v").textContent = "—"; return; } const diff = +v - g.stock; tv += diff * g.cost;
      tr.querySelector(".v").innerHTML = `<span style="color:${diff < 0 ? "var(--red)" : diff > 0 ? "var(--green)" : "var(--mute)"}">${diff > 0 ? "+" : ""}${fmt(diff, 2)}</span>`; }); $("#tv", d).innerHTML = `${t("variance")}: <b style="color:${tv < 0 ? "var(--red)" : "var(--green)"}">${money(tv)}</b>`; };
    d.addEventListener("input", calc); $("#dx", d).onclick = $("#tc", d).onclick = closeDrawer;
    $("#ta", d).onclick = () => { const counts = {}; $$("tbody tr", d).forEach(tr => { const v = tr.querySelector("input").value; if (v !== "" && +v !== ING(tr.dataset.id).stock) counts[tr.dataset.id] = +v; });
      const n = Object.keys(counts).length; if (!n) return closeDrawer();
      run(() => { for (const id in counts) { const g = ING(id), diff = counts[id] - g.stock; if (diff < 0) S.wastes.push({ id: uid("w"), date: ds(new Date()), ing: g.id, qty: r3(-diff), reason: "variance", cost: r2(-diff * g.cost) }); g.stock = counts[id]; } }, "POST", "/stocktake", { counts })
        .then(() => { closeDrawer(); toast(`${t("stocktake")} · ${n} · ${t("stockupd")}`); rerender(); }, () => {}); };
  });
}
function writeOff(ingId) {
  if (!S.ings.length) return;
  dlg(`<h3>− ${t("writeoff")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("ingredient")}<select class="in" id="wi">${S.ings.map(g => `<option value="${g.id}" ${g.id === ingId ? "selected" : ""}>${esc(nm(g))} (${fmt(g.stock, 2)} ${g.unit})</option>`).join("")}</select></label>
    <div class="fr"><label class="f">${t("qty")} <span id="wu"></span><input class="in num" id="wq" type="number" step="any" min="0"></label><label class="f">${t("reason")}<select class="in" id="wr">${["r_spoil", "r_drop", "r_expired", "r_staff", "r_other"].map(r => `<option value="${r}">${t(r)}</option>`).join("")}</select></label></div><p class="note" id="wc"></p></div>
    <div class="row"><button class="btn g" id="wx">${t("cancel")}</button><button class="btn red" id="wok">${t("writeoff")}</button></div>`, d => {
    const upd = () => { const g = ING($("#wi", d).value); $("#wu", d).textContent = "(" + g.unit + ")"; $("#wc", d).textContent = `${t("cost")}: ${money(effCost(g) * (+$("#wq", d).value || 0))}`; };
    upd(); d.addEventListener("input", upd); d.addEventListener("change", upd); $("#wx", d).onclick = () => d.close();
    $("#wok", d).onclick = () => { const g = ING($("#wi", d).value), q = +$("#wq", d).value, reason = $("#wr", d).value; if (!(q > 0)) return toast(t("price_gt0"), "var(--red)");
      run(() => { g.stock = r3(g.stock - q); S.wastes.push({ id: uid("w"), date: ds(new Date()), ing: g.id, qty: q, reason, cost: r2(effCost(g) * q) }); }, "POST", "/wastes", { ing: g.id, qty: q, reason })
        .then(() => { d.close(); toast(`${nm(g)} −${q} ${g.unit}`, "var(--amber)"); rerender(); }, () => {}); };
  });
}

/* ---- Purchases ---- */
VIEWS.purchases = function () {
  $("#topR").innerHTML = `<button class="btn" id="newP">${t("newpurchase")}</button>`;
  const list = S.purchases.slice().sort((a, b) => b.date.localeCompare(a.date));
  const A = ds(range("d30")[0]), sum = p => p.lines.reduce((x, l) => x + l.total, 0);
  const tot = list.filter(p => p.date >= A).reduce((a, p) => a + sum(p), 0);
  const bySup = {}; list.filter(p => p.date >= A).forEach(p => bySup[p.sup] = (bySup[p.sup] || 0) + sum(p));
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("total_pur")} · ${t("d30")}</div><div class="v num">${money(tot, 0)}</div><small>${t("vatin")}: ${money(tot - net(tot), 0)}</small></div>
    ${Object.entries(bySup).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([sp, v]) => `<div class="card kpi"><div class="lab">${esc(sp)}</div><div class="v num">${money(v, 0)}</div></div>`).join("")}</div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("date")}</th><th>${t("supplier")}</th><th>${t("invoice")}</th><th>${t("lines")}</th><th class="n">${t("amount")}</th></tr></thead>
    <tbody>${list.map(p => `<tr><td class="num">${p.date}</td><td><b>${esc(p.sup)}</b></td><td style="color:var(--mute)">${esc(p.inv || "")}</td><td style="white-space:normal;min-width:240px">${p.lines.map(l => `${esc(nm(ING(l.ing)))} ${fmt(l.qty, 2)} ${ING(l.ing)?.unit || ""}`).join(" · ")}</td><td class="n num"><b>${money(sum(p))}</b></td></tr>`).join("") || `<tr><td colspan="5" class="empty">—</td></tr>`}</tbody></table></div>
    <p class="note" style="margin-top:10px">${L("შესყიდვის გატარებისას მარაგი იზრდება, ხოლო ინგრედიენტის ფასი ითვლება შეწონილი საშუალოთი — ასე რეცეპტების ღირებულება ყოველთვის აქტუალურია.", "Saving a purchase adds stock and recalculates the ingredient price as a weighted average, so recipe costs stay current.", "Enregistrer un achat ajoute du stock et recalcule le prix de l'ingrédient en moyenne pondérée : le coût des recettes reste à jour.")}</p></div>`;
  $("#newP").onclick = () => newPurchase();
};
function newPurchase(ingId) {
  if (!S.ings.length) return toast(t("newing"), "var(--amber)");
  const pre = Array.isArray(ingId) ? ingId : null; if (pre) ingId = null;
  const p = { id: uid("p"), date: ds(new Date()), sup: ingId ? ING(ingId).sup : "", inv: "", lines: pre || [{ ing: ingId || S.ings[0].id, qty: 0, total: 0 }] };
  openDrawer(`<header><h3>${pre ? t("reorder_d") : t("newpurchase").replace("+ ", "")}</h3><button class="btn g sm" style="margin-left:auto" id="dx">${XI}</button></header>
    <div class="body"><div class="fr"><label class="f">${t("date")}<input class="in" type="date" id="pd" value="${p.date}"></label><label class="f">${t("supplier")}<input class="in" id="ps" list="sups" value="${esc(p.sup)}"></label><label class="f">${t("invoice")}<input class="in" id="pi"></label></div>
    <datalist id="sups">${[...new Set(S.ings.map(g => g.sup).filter(Boolean))].map(s => `<option value="${esc(s)}">`).join("")}</datalist>
    <div><div class="ch" style="margin-bottom:8px"><h3>${t("lines")}</h3><button class="r btn sm g" id="pl">${t("addline")}</button></div><div id="plines" style="display:flex;flex-direction:column;gap:10px"></div></div><div id="psum"></div></div>
    <footer><button class="btn g" id="pc">${t("cancel")}</button><button class="btn" id="pok">${t("save")}</button></footer>`, d => {
    const hint = (l, el) => { const g = ING(l.ing), up = l.qty ? l.total / l.qty : 0, diff = g && up && g.cost ? (up - g.cost) / g.cost : 0;
      el.innerHTML = up ? `${money(up)}/${g.unit} · ${t("current")} ${money(g.cost)} ${diff ? `<span style="color:${diff > 0 ? "var(--red)" : "var(--green)"}">${diff > 0 ? "▲" : "▼"} ${fmt(Math.abs(diff) * 100, 1)}%</span>` : ""}` : ""; };
    const sumUp = () => $("#psum", d).innerHTML = `<div class="tot big"><span>${t("total")}</span><span class="num">${money(p.lines.reduce((a, l) => a + (l.total || 0), 0))}</span></div>`;
    const draw = () => { $("#plines", d).innerHTML = p.lines.map((l, i) => `<div data-i="${i}" style="display:grid;grid-template-columns:1fr 80px 92px 30px;gap:6px;align-items:center"><select class="in" data-k="ing">${S.ings.map(x => `<option value="${x.id}" ${x.id === l.ing ? "selected" : ""}>${esc(nm(x))} (${x.unit})</option>`).join("")}</select>
      <input class="in num" data-k="qty" type="number" step="any" min="0" placeholder="${t("qty")}" value="${l.qty || ""}"><input class="in num" data-k="total" type="number" step="0.01" min="0" placeholder="${t("linetotal")}" value="${l.total || ""}"><button class="btn sm g" data-k="rm">${XI}</button>
      <small style="grid-column:1/-1;color:var(--mute)" class="hint"></small></div>`).join("");
      $$("#plines [data-i]", d).forEach(r => hint(p.lines[+r.dataset.i], r.querySelector(".hint"))); sumUp(); };
    draw();
    $("#plines", d).addEventListener("input", e => { const row = e.target.closest("[data-i]"), k = e.target.dataset.k; if (!row || !k) return; const l = p.lines[+row.dataset.i];
      l[k] = k === "ing" ? e.target.value : +e.target.value || 0; hint(l, row.querySelector(".hint")); sumUp(); });
    $("#plines", d).addEventListener("change", e => { if (e.target.dataset.k === "ing") { const row = e.target.closest("[data-i]"); p.lines[+row.dataset.i].ing = e.target.value; hint(p.lines[+row.dataset.i], row.querySelector(".hint")); } });
    $("#plines", d).addEventListener("click", e => { if (e.target.closest("[data-k=rm]")) { p.lines.splice(+e.target.closest("[data-i]").dataset.i, 1); draw(); } });
    $("#pl", d).onclick = () => { p.lines.push({ ing: S.ings[0].id, qty: 0, total: 0 }); draw(); };
    $("#dx", d).onclick = $("#pc", d).onclick = closeDrawer;
    $("#pok", d).onclick = () => {
      p.date = $("#pd", d).value || ds(new Date()); p.sup = $("#ps", d).value.trim(); p.inv = $("#pi", d).value.trim(); const lines = p.lines.filter(l => l.qty > 0 && l.total > 0); if (!lines.length) return toast(t("required"), "var(--red)");
      p.lines = lines;
      run(() => { for (const l of lines) { const g = ING(l.ing), old = Math.max(0, g.stock); g.cost = Math.round(((old * g.cost) + l.total) / (old + l.qty) * 10000) / 10000; g.stock = r3(g.stock + l.qty); if (p.sup && !g.sup) g.sup = p.sup; } S.purchases.push(p); },
        "POST", "/purchases", { date: p.date, sup: p.sup, inv: p.inv, lines }).then(() => { closeDrawer(); toast(`${t("stockupd")} · ${t("avgcost_upd")}`); rerender(); }, () => {}); };
  });
}

/* ---- Waste ---- */
VIEWS.waste = function () {
  $("#topR").innerHTML = `<button class="btn red" id="newW">− ${t("writeoff")}</button>`;
  const list = S.wastes.slice().sort((a, b) => b.date.localeCompare(a.date)), A = ds(range("d30")[0]);
  const tot = list.filter(w => w.date >= A).reduce((a, w) => a + w.cost, 0);
  const byR = {}; list.filter(w => w.date >= A).forEach(w => byR[w.reason] = (byR[w.reason] || 0) + w.cost);
  const rl = r => r === "variance" ? t("variance") : t(r);
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("wastes_total")} · ${t("d30")}</div><div class="v num" style="color:var(--amber)">${money(tot)}</div></div>
    ${Object.entries(byR).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([r, v]) => `<div class="card kpi"><div class="lab">${rl(r)}</div><div class="v num">${money(v)}</div></div>`).join("")}</div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("date")}</th><th>${t("ingredient")}</th><th class="n">${t("qty")}</th><th>${t("reason")}</th><th class="n">${t("cost")}</th></tr></thead>
    <tbody>${list.map(w => `<tr><td class="num">${w.date}</td><td>${esc(nm(ING(w.ing)))}</td><td class="n num">${fmt(w.qty, 2)} ${ING(w.ing)?.unit || ""}</td><td><span class="tag warn">${rl(w.reason)}</span></td><td class="n num">${money(w.cost)}</td></tr>`).join("") || `<tr><td colspan="5" class="empty">—</td></tr>`}</tbody></table></div></div>`;
  $("#newW").onclick = () => writeOff();
};

/* ---- Expenses ---- */
VIEWS.expenses = function () {
  $("#topR").innerHTML = `<button class="btn" id="newE">${t("newexpense")}</button>`;
  const mon = S.expenses.filter(e => e.period === "monthly").reduce((a, e) => a + e.amount, 0);
  $("#view").innerHTML = `<div class="grid g4"><div class="card kpi"><div class="lab">${t("exp_total")}</div><div class="v num">${money(mon, 0)}</div><small>≈ ${money(mon * 12 / 365, 0)} ${t("perday")}</small></div></div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("name")}</th><th>${t("category")}</th><th>${t("period")}</th><th>${t("date")}</th><th class="n">${t("amount")}</th><th></th></tr></thead>
    <tbody>${S.expenses.map(e => `<tr data-id="${e.id}"><td><b>${esc(e.name)}</b></td><td>${t(e.cat)}</td><td><span class="tag ${e.period === "monthly" ? "vio" : "mutet"}">${t(e.period)}</span></td><td class="num">${e.date}</td><td class="n num">${money(e.amount)}</td><td><button class="btn sm g" data-a="del" aria-label="${t("del")}">${XI}</button></td></tr>`).join("") || `<tr><td colspan="6" class="empty">—</td></tr>`}</tbody></table></div></div>`;
  $("#view tbody").onclick = e => { const b = e.target.closest("[data-a=del]"); if (!b || !confirm(t("sure"))) return; const id = b.closest("tr").dataset.id; run(() => { S.expenses = S.expenses.filter(x => x.id !== id); }, "DELETE", "/ent/expense/" + id).then(rerender, () => {}); };
  $("#newE").onclick = () => dlg(`<h3>${t("newexpense").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("name")}<input class="in" id="en"></label>
    <div class="fr"><label class="f">${t("category")}<select class="in" id="ec">${["e_rent", "e_salary", "e_util", "e_mkt", "e_soft", "e_other"].map(c => `<option value="${c}">${t(c)}</option>`).join("")}</select></label><label class="f">${t("amount")}<input class="in num" id="ea" type="number" step="0.01" min="0"></label></div>
    <div class="fr"><label class="f">${t("period")}<select class="in" id="ep"><option value="monthly">${t("monthly")}</option><option value="once">${t("once")}</option></select></label><label class="f">${t("date")}<input class="in" id="ed" type="date" value="${ds(new Date())}"></label></div></div>
    <div class="row"><button class="btn g" id="ex">${t("cancel")}</button><button class="btn" id="eok">${t("save")}</button></div>`, d => {
    $("#ex", d).onclick = () => d.close();
    $("#eok", d).onclick = () => { const a = +$("#ea", d).value, n = $("#en", d).value.trim() || t($("#ec", d).value); if (!(a > 0)) return toast(t("price_gt0"), "var(--red)");
      const ex = { id: uid("e"), name: n, cat: $("#ec", d).value, amount: a, period: $("#ep", d).value, date: $("#ed", d).value || ds(new Date()) };
      run(() => { S.expenses.push(ex); }, "PUT", "/ent/expense/" + ex.id, { json: ex }).then(() => { d.close(); toast(t("saved")); rerender(); }, () => {}); };
  });
};

/* ---- Reports (P&L) ---- */
let repPer = "month";
VIEWS.reports = function () {
  $("#topR").innerHTML = `<div class="seg" id="rp">${["d7", "d30", "month", "lastmonth"].map(k => `<button data-k="${k}" class="${k === repPer ? "on" : ""}">${t(k)}</button>`).join("")}</div><button class="btn g" id="csv">${t("export")}</button><button class="btn g" id="prt">${t("print")}</button>`;
  const [a, b] = range(repPer), s = stats(a, b), nr = s.netRev || 1;
  const be = s.gm > 0 ? s.opex / s.days / ((s.netRev - s.cogs - s.wst) / nr) * (1 + S.cfg.vat / 100) : 0;
  const row = (l, v, cls = "", p) => `<tr class="${cls}"><td>${l}</td><td class="n">${money(v)}${p != null ? `<span class="pc">${pct(p)}</span>` : `<span class="pc"></span>`}</td></tr>`;
  const opexRows = {}; for (const e of S.expenses) { let v = 0; if (e.period === "monthly") v = e.amount * 12 / 365 * s.days; else if (e.date >= ds(a) && e.date <= ds(b)) v = e.amount; if (v) opexRows[e.cat] = (opexRows[e.cat] || 0) + v; }
  const cats = Object.entries(s.byCat).sort((x, y) => y[1].rev - x[1].rev);
  $("#view").innerHTML = `<div class="grid g12"><div class="card" id="plCard"><div class="ch"><div><h3>${t("pl")}</h3><p class="sub">${esc(S.cfg.name)} · ${ds(a)} → ${ds(b)} · ${s.days} ${t("days")}</p></div></div>
    <table class="pl"><tbody>${row(t("grossrev"), s.gross)}${row("− " + t("vatout") + ` (${S.cfg.vat}%)`, -s.vatOut, "ind")}${row(t("netrev"), s.netRev, "s", 1)}
    ${row("− " + t("cogs"), -s.cogs, "ind", s.cogs / nr)}${row("− " + t("wastec"), -s.wst, "ind", s.wst / nr)}${row(t("grossp"), s.grossProfit, "s", s.grossProfit / nr)}
    ${Object.entries(opexRows).map(([c, v]) => row("− " + t(c), -v, "ind", v / nr)).join("")}${row(t("opex"), -s.opex, "s", s.opex / nr)}
    <tr class="final"><td>${t("netprofit")}</td><td class="n" style="color:${s.netProfit >= 0 ? "var(--green)" : "var(--red)"}">${money(s.netProfit)}<span class="pc">${pct(s.netProfit / nr)}</span></td></tr></tbody></table>
    <p class="note" style="margin-top:12px">${L("ფიქსირებული ხარჯები ნაწილდება დღეების მიხედვით. თვითღირებულება აღებულია გაყიდვის მომენტის რეცეპტის ფასით. ეს მმართველობითი ანგარიშია — საგადასახადო დეკლარაციას ბუღალტერი ადასტურებს.", "Fixed costs are spread by day. Cost of goods uses each item's recipe cost at the moment of sale. This is a management report — your accountant confirms tax filings.", "Les charges fixes sont réparties par jour. Le coût des ventes utilise le coût de recette au moment de la vente. Ceci est un rapport de gestion — votre comptable valide les déclarations fiscales.")}</p></div>
    <div style="display:flex;flex-direction:column;gap:14px"><div class="grid g3">
      <div class="card kpi"><div class="lab">${t("foodcost")}</div><div class="v num">${pct(s.fc)}</div><small>${t("target")} ${S.cfg.target}%</small></div>
      <div class="card kpi"><div class="lab">${t("breakeven")}</div><div class="v num">${money(be, 0)}</div><small>${t("revenue")} ${t("perday")} · ${L("ახლა", "now", "actuel")} ${money(s.gross / s.days, 0)}</small></div>
      <div class="card kpi"><div class="lab">${t("vatpay")}</div><div class="v num">${money(s.vatOut - s.vatIn, 0)}</div><small>${money(s.vatOut, 0)} − ${money(s.vatIn, 0)} (${t("vatin")})</small></div></div>
    <div class="card"><div class="ch"><h3>${t("bycat")}</h3></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("category")}</th><th class="n">${t("qty")}</th><th class="n">${t("revenue")}</th><th class="n">${t("cost")}</th><th class="n">${t("fcp")}</th><th class="n">${t("margin")}</th></tr></thead>
      <tbody>${cats.map(([c, v]) => `<tr><td>${esc(nm(catOf(c)))}</td><td class="n num">${fmt(v.q)}</td><td class="n num">${money(v.rev, 0)}</td><td class="n num">${money(v.cost, 0)}</td><td class="n num">${pct(v.cost / (net(v.rev) || 1))}</td><td class="n num">${money(net(v.rev) - v.cost, 0)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td>${t("total")}</td><td class="n num">${fmt(cats.reduce((x, [, v]) => x + v.q, 0))}</td><td class="n num">${money(s.gross, 0)}</td><td class="n num">${money(s.cogs, 0)}</td><td class="n num">${pct(s.fc)}</td><td class="n num">${money(s.netRev - s.cogs, 0)}</td></tr></tfoot></table></div></div>
    <div class="card"><div class="ch"><h3>${t("salescost")}</h3></div><div id="rlc" style="position:relative"></div></div></div></div>`;
  const days = daysIn(a, b);
  lineChart($("#rlc"), days, days.map(d => ({ rev: s.byDay[d]?.rev || 0, cost: s.byDay[d]?.cost || 0 })), [{ k: "rev", c: "#8b7cff", l: t("sales") }, { k: "cost", c: "#f06ba8", l: t("cost") }]);
  $("#rp").onclick = e => { const bt = e.target.closest("button"); if (!bt) return; repPer = bt.dataset.k; rerender(); };
  $("#prt").onclick = () => { const pa = $("#printArea"); pa.innerHTML = `<div style="background:#fff;color:#111;font:14px Inter,'Noto Sans Georgian',sans-serif;padding:10px">${$("#plCard").innerHTML}</div>`; pa.hidden = false; print(); pa.hidden = true; };
  $("#csv").onclick = () => {
    const rows = [["order", "datetime", "payment", "discount_pct", "item", "category", "qty", "unit_price", "line_total_incl_vat", "line_net", "unit_cost", "line_cost"]];
    for (const o of s.o) for (const [id, q, p, c] of o.lines) { const it = ITEM(id), lt = p * q * (1 - o.disc / 100); rows.push([o.id, new Date(o.t).toISOString(), o.pay, o.disc, it ? nm(it) : id, it ? nm(catOf(it.cat)) : "", q, p, r2(lt), r2(net(lt)), c, r2(c * q)]); }
    const csv = "\ufeff" + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); el.download = `sales_${ds(a)}_${ds(b)}.csv`; el.click(); toast(`CSV · ${fmt(rows.length - 1)}`);
  };
};

/* ---- Team (owner, cloud) ---- */
VIEWS.team = function () {
  if (!CLOUD) { $("#view").innerHTML = `<div class="card" style="max-width:560px"><h3>${t("team")}</h3><p class="note" style="margin:8px 0 14px">${t("teamnote")}</p><p class="note">${t("localmode")}</p><button class="btn" style="margin-top:12px" id="gc">${t("gocloud")}</button></div>`; $("#gc").onclick = () => { localStorage.removeItem(MODEK); showAuth("signup"); }; return; }
  $("#topR").innerHTML = `<button class="btn" id="addU">${t("adduser")}</button>`;
  $("#view").innerHTML = `<div class="card"><p class="note" style="margin-bottom:12px">${t("teamnote")}</p><div class="scroll"><table class="tbl"><thead><tr><th>${t("name")}</th><th>${t("email")}</th><th>${t("role")}</th><th></th></tr></thead><tbody id="ut"><tr><td colspan="4" class="empty">${t("loading")}</td></tr></tbody></table></div></div>`;
  const draw = async () => {
    let users; try { users = (await api("/users")).users; } catch (x) { return toast(errMsg(x), "var(--red)"); }
    if (!$("#ut")) return;
    $("#ut").innerHTML = users.map(u => `<tr data-id="${u.id}"><td><b>${esc(u.name)}</b> ${u.id === ME.id ? `<span class="tag vio">${t("you")}</span>` : ""}</td><td style="color:var(--mute)">${esc(u.email)}</td>
      <td>${u.role === "owner" ? `<span class="tag ok">${t("owner")}</span>` : `<select class="in" data-a="role" style="width:auto;padding:5px 8px">${["manager", "cashier"].map(r => `<option value="${r}" ${r === u.role ? "selected" : ""}>${t(r)}</option>`).join("")}</select>`} ${u.active ? "" : `<span class="tag bad">${t("inactive")}</span>`}</td>
      <td>${u.id === ME.id || u.role === "owner" ? "" : `<div style="display:flex;gap:5px"><button class="btn sm g" data-a="act">${u.active ? t("deactivate") : t("activate")}</button><button class="btn sm red" data-a="del" aria-label="${t("del")}">${XI}</button></div>`}</td></tr>`).join("");
    $("#ut").onchange = async e => { if (e.target.dataset.a !== "role") return; try { await api("/users/" + e.target.closest("tr").dataset.id, "PATCH", { role: e.target.value }); toast(t("saved")); } catch (x) { toast(errMsg(x), "var(--red)"); } };
    $("#ut").onclick = async e => { const b = e.target.closest("button[data-a]"); if (!b) return; const id = b.closest("tr").dataset.id, u = users.find(x => x.id === id);
      try {
        if (b.dataset.a === "act") await api("/users/" + id, "PATCH", { active: u.active ? 0 : 1 });
        if (b.dataset.a === "del") { if (!confirm(t("sure"))) return; await api("/users/" + id, "DELETE"); }
        toast(t("saved")); draw();
      } catch (x) { toast(errMsg(x), "var(--red)"); } };
  };
  draw();
  $("#addU").onclick = () => dlg(`<h3>${t("adduser").replace("+ ", "")}</h3><form id="uf" style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("name")}<input class="in" name="name" required maxlength="80"></label><label class="f">${t("email")}<input class="in" name="email" type="email" required></label>
    <div class="fr"><label class="f">${t("role")}<select class="in" name="role"><option value="cashier">${t("cashier")}</option><option value="manager">${t("manager")}</option></select></label></div>
    <div class="row"><button type="button" class="btn g" id="ux">${t("cancel")}</button><button class="btn">${t("save")}</button></div></form>`, d => {
    $("#ux", d).onclick = () => d.close();
    $("#uf", d).onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); try { await api("/users", "POST", f); d.close(); toast(`${esc(f.email)} · ${t("saved")}`); draw(); } catch (x) { toast(errMsg(x), "var(--red)"); } };
  });
};
const rid8 = () => { const a = "abcdefghjkmnpqrstuvwxyz23456789"; return Array.from(crypto.getRandomValues(new Uint8Array(10)), b => a[b % a.length]).join(""); };

/* ---- Settings ---- */
VIEWS.settings = function () {
  $("#view").innerHTML = `<div class="grid g2"><div class="card"><h3 style="margin-bottom:12px">${t("settings")}</h3><div style="display:flex;flex-direction:column;gap:12px">
    <label class="f">${t("bizname")}<input class="in" id="cn" value="${esc(S.cfg.name)}"></label>
    <div class="fr"><label class="f">${t("currency")}<select class="in" id="ccur">${Object.keys(CUR).map(c => `<option ${c === S.cfg.cur ? "selected" : ""}>${c}</option>`).join("")}</select></label>
      <label class="f">${t("vatrate")}<input class="in num" id="cvat" type="number" step="0.5" min="0" max="40" value="${S.cfg.vat}"></label><label class="f">${t("targetfc")}<input class="in num" id="ctg" type="number" step="1" min="10" max="60" value="${S.cfg.target}"></label></div>
    <label class="f">${t("language")}<select class="in" id="clang"><option value="en" ${LANG === "en" ? "selected" : ""}>English</option><option value="fr" ${LANG === "fr" ? "selected" : ""}>Français</option><option value="ka" ${LANG === "ka" ? "selected" : ""}>ქართული</option></select></label>
    <button class="btn" id="csave" style="align-self:flex-start">${t("save")}</button>
    <p class="note">${L("საქართველო: დღგ 18%. საფრანგეთი: რესტორანში 10%, წასაღები ცივი კერძი და უალკოჰოლო სასმელი 5.5%.", "Georgia: VAT 18%. France: 10% on site, 5.5% for cold takeaway food and soft drinks.", "Géorgie : TVA 18 %. France : 10 % sur place, 5,5 % pour les plats froids et boissons sans alcool à emporter.")}</p></div></div>
    <div class="card"><h3 style="margin-bottom:12px">${t("data")}</h3><div style="display:flex;flex-wrap:wrap;gap:8px">
      <button class="btn g" id="dexp">${t("exportjson")}</button><label class="btn g" style="cursor:pointer">${t("importjson")}<input type="file" id="dimp" accept="application/json" hidden></label>
      <button class="btn g" id="ddemo">${t("resetdemo")}</button><button class="btn red" id="dempty">${t("startempty")}</button></div>
      ${CLOUD ? "" : `<p class="note" style="margin-top:12px">${t("storage_note")}</p>`}
      <p class="note" style="margin-top:8px">${CLOUD ? t("cloudnote") : t("localmode")}</p>
      <p class="note" style="margin-top:8px">${fmt(S.orders.length)} · ${t("orders")} — ${S.items.length} · ${t("item")} — ${S.ings.length} · ${t("ingredient")} — ${(JSON.stringify(S).length / 1024).toFixed(0)} KB</p></div></div>`;
  if (CLOUD) $("#view").insertAdjacentHTML("beforeend", `<div class="card mt" style="max-width:560px"><h3>${t("account")}</h3><p style="margin-top:6px"><b>${esc(ME.name)}</b> · ${esc(ME.email)} · ${t(role)}</p><p class="note" style="margin-top:6px">${t("acc_note")}</p>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px"><button class="btn g" id="lall">${t("logout_all")}</button><span class="note">${t("logout_all_d")}</span></div></div>`);
  if ($("#lall")) $("#lall").onclick = async () => { if (!confirm(t("sure"))) return; try { await api("/auth/logout-all", "POST"); } catch (_) {} signOut(true); };
  const logs = (S.logs || []).slice().sort((x, y) => y.t - x.t).slice(0, 60);
  $("#view").insertAdjacentHTML("beforeend", `<div class="card mt"><div class="ch"><div><h3>${t("activity")}</h3><p class="sub">${t("activity_s")}</p></div></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("time")}</th><th>${t("name")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>
    ${logs.map(l => `<tr><td class="num" style="color:var(--mute)">${new Date(l.t).toLocaleString(loc(), { dateStyle: "short", timeStyle: "short" })}</td><td>${esc(l.by)} <small style="color:var(--mute)">${l.role ? t(l.role) : ""}</small></td><td><span class="tag ${l.act === "void" || l.act === "delete" || l.act === "user_del" ? "bad" : l.act === "price" ? "warn" : "vio"}">${esc(T[LANG]["act_" + l.act] || T.en["act_" + l.act] || l.act)}</span></td><td style="white-space:normal">${esc(l.d)}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div></div>`);
  $("#csave").onclick = () => { const cfg = { name: $("#cn").value.trim() || "Ghostdesk", cur: $("#ccur").value, vat: Math.max(0, +$("#cvat").value || 0), target: +$("#ctg").value || 30 }; LANG = $("#clang").value; localStorage.setItem(KEY + "-lang", LANG);
    run(() => { Object.assign(S.cfg, cfg); addLog("settings", `${cfg.name} · ${cfg.cur} · ${cfg.vat}% · ${cfg.target}%`); }, "PUT", "/cfg", { cfg }).then(() => { toast(t("saved")); go("settings"); }, () => {}); };
  $("#dexp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `ghostdesk-backup-${ds(new Date())}.json`; a.click(); };
  $("#dimp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(txt => { try { const d = cleanState(JSON.parse(txt)); if (!d.items.length && !d.ings.length) throw 0; if (CLOUD) { toast(t("importing"), "var(--vio)"); uploadState(d).then(enterCloud).then(() => toast(t("saved")), x => toast(errMsg(x), "var(--red)")); } else { S = d; save(); toast(t("saved")); go("dash"); } } catch (_) { toast("JSON", "var(--red)"); } }); };
  $("#ddemo").onclick = async () => { if (!confirm(t("confirm_empty"))) return; const cfg = { ...S.cfg }; demo(); S.cfg = { ...S.cfg, name: cfg.name, cur: cfg.cur, vat: cfg.vat };
    if (CLOUD) { toast(t("importing"), "var(--vio)"); try { S = trimDemo(S); await uploadState(S); await enterCloud(); } catch (x) { toast(errMsg(x), "var(--red)"); } } else { save(); go(ROLE[role][0]); } };
  $("#dempty").onclick = async () => { if (!confirm(t("confirm_empty"))) return; const empty = { v: 1, cfg: { ...S.cfg }, cats: S.cats, ings: [], items: [], orders: [], purchases: [], wastes: [], expenses: [], counter: 1001 };
    if (CLOUD) { try { await uploadState(empty); await enterCloud(); go("stock"); } catch (x) { toast(errMsg(x), "var(--red)"); } } else { S = empty; save(); go("stock"); } };
};

/* ============ boot ============ */
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/console/sw.js", { scope: "/console/" }).catch(() => {});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
(async function boot() {
  const q0 = new URLSearchParams(location.search).get("demo"); if (q0 !== null) return enterDemo(ROLE[q0] ? q0 : "owner", true);
  if (localStorage.getItem(TOKK)) {
    try { await enterCloud(); return; }
    catch (e) { if (e.status === 401 || !localStorage.getItem(TOKK)) { localStorage.removeItem(TOKK); return showAuth("login"); }
      if (enterOffline()) return;
      const v = $("#authv"); v.hidden = false; v.innerHTML = `<div class="authbox"><h2>${t("offline")}</h2><p class="sub">${errMsg(e)}</p><button class="btn" style="margin-top:14px" id="reload">↻</button></div>`; $("#reload").onclick = () => location.reload(); return; }
  }
  const qs = new URLSearchParams(location.search);
  if (qs.has("demo")) { const r = qs.get("demo"); return enterDemo(ROLE[r] ? r : "owner", true); }
  if (localStorage.getItem(MODEK) === "demo") { load(); go(location.hash.slice(1) || (role === "cashier" ? "pos" : "dash")); return; }
  showAuth(new URLSearchParams(location.search).has("signup") ? "signup" : "login");
})();
