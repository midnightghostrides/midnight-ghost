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
Object.assign(T.en, { e_last_owner: "This is the only owner of the restaurant. Make someone else owner first, or turn the account off.", e_protected: "Studio admin accounts are protected.", e_org: "Restaurant not found" });
Object.assign(T.fr, { e_last_owner: "C'est le seul propriétaire du restaurant. Nommez d'abord un autre propriétaire, ou désactivez le compte.", e_protected: "Les comptes administrateurs du studio sont protégés.", e_org: "Restaurant introuvable" });
Object.assign(T.ka, { e_last_owner: "ეს რესტორნის ერთადერთი მფლობელია. ჯერ სხვა დანიშნე მფლობელად ან ანგარიში გამორთე.", e_protected: "სტუდიის ადმინის ანგარიშები დაცულია.", e_org: "რესტორანი ვერ მოიძებნა" });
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
const COLL = { ing: "ings", item: "items", cat: "cats", purchase: "purchases", waste: "wastes", expense: "expenses", log: "logs", hook: "hooks", zone: "zones", courier: "couriers", cust: "custs" };
const IDR = /^[\w-]{1,40}$/, idv = v => typeof v === "string" && IDR.test(v), DR = /^\d{4}-\d{2}-\d{2}$/, OT = ["here", "away", "deliv"], OS = ["new", "prep", "ready", "done"];
const N = (v, a = -1e9, b = 1e9) => { const n = +v; return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : 0; };
const S2 = (v, m = 200) => typeof v === "string" ? v.slice(0, m) : "";
const BC = v => typeof v === "string" && /^[\w.-]{4,32}$/.test(v.trim()) ? v.trim() : "";
const NM = n => ({ ka: S2(n?.ka, 80), en: S2(n?.en, 80), fr: S2(n?.fr, 80) });
const HEV = ["order", "refund", "low_stock", "support"], CHN = ["direct", "web", "ubereats", "deliveroo", "wolt", "glovo", "bolt"], PLATF = ["ubereats", "deliveroo", "wolt", "glovo", "bolt"], DSS = ["wait", "out", "done"];
const PH = v => typeof v === "string" && /^[+\d][\d\s().-]{5,24}$/.test(v.trim()) ? v.trim() : "";
const ECATS = ["e_rent", "e_salary", "e_util", "e_mkt", "e_soft", "e_other"], RSN = ["r_spoil", "r_drop", "r_expired", "r_staff", "r_other", "variance"];
function cleanEnt(type, j) {
  if (!j || typeof j !== "object") return null; const id = IDR.test(String(j.id)) ? String(j.id) : null; if (!id) return null;
  const dt = v => DR.test(v) ? v : ds(new Date());
  switch (type) {
    case "ing": return { id, name: NM(j.name), unit: ["kg", "l", "pcs"].includes(j.unit) ? j.unit : "kg", cost: N(j.cost, 0), waste: N(j.waste, 0, 90), stock: N(j.stock), min: N(j.min, 0), sup: S2(j.sup, 80) };
    case "item": return { id, cat: idv(j.cat) ? j.cat : "", em: "", name: NM(j.name), price: N(j.price, 0), pack: N(j.pack, 0), active: j.active !== false, bc: BC(j.bc),
      recipe: (Array.isArray(j.recipe) ? j.recipe : []).map(l => l && idv(l.item) ? { item: l.item, qty: N(l.qty, 0) } : l && idv(l.ing) ? { ing: l.ing, qty: N(l.qty, 0) } : null).filter(Boolean) };
    case "cat": return { id, em: "", name: NM(j.name) };
    case "expense": return { id, name: S2(j.name, 80), cat: ECATS.includes(j.cat) ? j.cat : "e_other", amount: N(j.amount, 0), period: j.period === "once" ? "once" : "monthly", date: dt(j.date) };
    case "purchase": return { id, date: dt(j.date), sup: S2(j.sup, 80), inv: S2(j.inv, 60), lines: (Array.isArray(j.lines) ? j.lines : []).filter(l => l && idv(l.ing)).map(l => ({ ing: l.ing, qty: N(l.qty, 0), total: N(l.total, 0) })) };
    case "waste": return { id, date: dt(j.date), ing: idv(j.ing) ? j.ing : "", qty: N(j.qty, 0), reason: RSN.includes(j.reason) ? j.reason : "r_other", cost: N(j.cost, 0) };
    case "hook": return /^https:\/\//i.test(j.url) ? { id, url: S2(j.url, 400), name: S2(j.name, 60), events: (Array.isArray(j.events) ? j.events : []).filter(e => HEV.includes(e)), active: j.active !== false, secret: /^[a-f0-9]{32}$/.test(j.secret) ? j.secret : "" } : null;
    case "zone": return { id, name: S2(j.name, 60), fee: N(j.fee, 0, 1000), min: N(j.min, 0, 1e4), eta: N(j.eta, 5, 240) || 30, active: j.active !== false };
    case "courier": return { id, name: S2(j.name, 60), phone: PH(j.phone), active: j.active !== false };
    case "cust": return { id, name: S2(j.name, 80), phone: PH(j.phone), addr: S2(j.addr, 200), note: S2(j.note, 160), zone: idv(j.zone) ? j.zone : "", n: N(j.n, 0, 1e6), last: N(j.last, 0, 1e14) };
    case "log": return { id, t: N(j.t, 0, 1e14), by: S2(j.by, 80), role: ["owner", "manager", "cashier"].includes(j.role) ? j.role : "", act: S2(j.act, 40).replace(/\W/g, ""), d: S2(j.d, 200) };
  }
  return null;
}
function cleanOrd(o) {
  if (!o || typeof o !== "object") return null; const id = Number.isInteger(o.id) ? o.id : /^L\d{1,9}$/.test(o.id) ? o.id : null; if (id === null) return null;
  const x = { id, t: N(o.t, 0, 1e14), pay: o.pay === "cash" ? "cash" : "card", disc: N(o.disc, 0, 50), by: S2(o.by, 80), type: OT.includes(o.type) ? o.type : "here", st: OS.includes(o.st) ? o.st : "done",
    lines: (Array.isArray(o.lines) ? o.lines : []).filter(l => Array.isArray(l) && idv(l[0])).map(([i, q, p, c]) => [i, N(q, 0, 999), N(p, 0), N(c, 0)]) };
  if (o.table) x.table = S2(o.table, 12); if (o.note) x.note = S2(o.note, 160); if (typeof o.cid === "string" && /^[\w-]{6,40}$/.test(o.cid)) x.cid = o.cid;
  if (x.type === "deliv" && o.dl && typeof o.dl === "object") { const d = o.dl; x.dl = { ch: CHN.includes(d.ch) ? d.ch : "direct", name: S2(d.name, 80), phone: PH(d.phone), addr: S2(d.addr, 200), note: S2(d.note, 160), zone: idv(d.zone) ? d.zone : "", fee: N(d.fee, 0, 1000), com: N(d.com, 0, 60), cod: d.cod === true, ref: S2(d.ref, 40), eta: N(d.eta, 0, 240), cr: idv(d.cr) ? d.cr : "", tout: N(d.tout, 0, 1e14), tdone: N(d.tdone, 0, 1e14) }; x.ds = DSS.includes(o.ds) ? o.ds : "done"; }
  if (o.pending) x.pending = true; if (o.offline) x.offline = 1; if (o.void && typeof o.void === "object") x.void = { by: S2(o.void.by, 80), t: N(o.void.t, 0, 1e14), reason: S2(o.void.reason, 120) };
  return x;
}
function cleanState(st) {
  for (const [type, k] of Object.entries(COLL)) st[k] = (Array.isArray(st[k]) ? st[k] : []).map(j => cleanEnt(type, j)).filter(Boolean);
  st.orders = (Array.isArray(st.orders) ? st.orders : []).map(cleanOrd).filter(Boolean);
  const c = st.cfg || {}; st.cfg = { name: S2(c.name, 80) || "Ghostdesk", cur: ["EUR", "USD", "GEL"].includes(c.cur) ? c.cur : "EUR", vat: N(c.vat, 0, 40), target: N(c.target, 5, 80) || 33, lang: c.lang, digest: c.digest === true, com: Object.fromEntries(PLATF.map(k => [k, N(c.com?.[k], 0, 60)])) };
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
      try { const r = await api("/orders", "POST", { lines: item.lines, pay: item.pay, disc: item.disc, cid: item.cid, t: item.t, type: item.type, table: item.table, note: item.note, dl: item.dl });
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
  const st = await api("/state"); ME = st.user; role = ME.role; Object.assign(ROLE, JSON.parse(JSON.stringify(ROLE0))); if (ME.super) ROLE[role] = [...ROLE[role], ...APAGES]; ANNS = Array.isArray(st.anns) ? st.anns : []; AD = null; lastSync = st.now; fromState(st); CLOUD = true; localStorage.setItem(MODEK, "cloud");
  const q = queue(); if (q.length) { const pn = pendingNeeds(); for (const id in pn) { const g = ING(id); if (g) g.stock = r3(g.stock - pn[id]); } }
  $("#authv").hidden = true; startSync(); go(location.hash.slice(1) || (role === "cashier" ? "pos" : "dash")); setOnline(true); cacheState(true); flush();
}
function enterDemo(r = "owner", fresh = false) {
  cart = {}; localStorage.setItem(MODEK, "demo"); Object.assign(ROLE, JSON.parse(JSON.stringify(ROLE0))); AD = null; ANNS = demoAnns(); CLOUD = false; ME = null; clearInterval(syncTimer);
  if (fresh) { demo(); save(); } else load();
  role = ROLE[r] ? r : "owner"; localStorage.setItem(KEY + "-role", role);
  const want = location.hash.slice(1), start = ROLE[role].includes(want) ? want : role === "cashier" ? "pos" : role === "super" ? "a_over" : "dash";
  $("#authv").hidden = true; history.replaceState(null, "", location.pathname + "#" + start);
  go(start); scrollTo({ top: 0 });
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
  S.zones = [["z1", L("ვაკე", "Old Town", "Vieux-Nice"), 2.5, 12, 25], ["z2", L("საბურთალო", "Port", "Port"), 3.5, 15, 35], ["z3", L("ვერა", "Cimiez", "Cimiez"), 4.5, 20, 40]].map(([id, name, fee, min, eta]) => ({ id, name, fee, min, eta, active: true }));
  S.couriers = [["k1", "Mehdi", "+33 6 12 34 56 78"], ["k2", "Ilia", "+33 6 98 76 54 32"], ["k3", "Nora", "+33 7 11 22 33 44"]].map(([id, name, phone]) => ({ id, name, phone, active: true }));
  const CU = [["Sophie Laurent", "+33 6 41 22 10 05", "12 rue Droite", "z1"], ["Marc Rossi", "+33 6 52 87 33 19", "4 quai Lunel", "z2"], ["Elena Petrova", "+33 7 66 10 45 21", "31 bd de Cimiez", "z3"], ["Tom Becker", "+33 6 20 45 88 71", "7 rue Pairolière", "z1"], ["Amira Haddad", "+33 6 77 31 02 94", "18 rue Cassini", "z2"]];
  S.custs = CU.map(([name, phone, addr, zone], i) => ({ id: "cu" + i, name, phone, addr, note: "", zone, n: 0, last: 0 }));
  S.cfg.com = { ubereats: 30, deliveroo: 30, wolt: 25, glovo: 28, bolt: 25 };
  const chPick = () => { const r = rnd(); return r < .34 ? "direct" : r < .44 ? "web" : r < .7 ? "ubereats" : r < .88 ? "deliveroo" : r < .96 ? "wolt" : "glovo"; };
  for (const o of S.orders) { if (o.st || rnd() > .17) continue; const ch = chPick(), own = ch === "direct" || ch === "web", c = S.custs[Math.floor(rnd() * S.custs.length)], z = S.zones.find(x => x.id === c.zone), dur = 22 + Math.floor(rnd() * 24);
    o.type = "deliv"; o.ds = "done"; o.dl = { ch, name: own ? c.name : "", phone: own ? c.phone : "", addr: own ? c.addr : "", note: "", zone: own ? z.id : "", fee: own ? z.fee : 0, eta: own ? z.eta : 0, com: own ? 0 : S.cfg.com[ch], cod: own && rnd() < .3, ref: own ? "" : String(1000 + Math.floor(rnd() * 9000)), cr: own ? S.couriers[Math.floor(rnd() * 3)].id : "", tout: o.t + 12 * 60e3, tdone: o.t + dur * 60e3 };
    if (own) { c.n++; c.last = Math.max(c.last, o.t); } }
  const dlv1 = S.orders.find(o => o.st === "new" && o.type === "deliv"); if (dlv1) { const c = S.custs[0]; dlv1.ds = "wait"; dlv1.dl = { ch: "direct", name: c.name, phone: c.phone, addr: c.addr, note: L("კარზე დარეკეთ", "Ring the bell", "Sonnez à la porte"), zone: "z1", fee: 2.5, eta: 25, com: 0, cod: true, ref: "", cr: "", tout: 0, tdone: 0 }; }
  [[16, "ready", "wait", "ubereats", ["shawxl", "colaI"]], [24, "done", "out", "direct", ["double", "friesm", "lemI"]]].forEach(([m, st, dsx, ch, ids]) => { const c = S.custs[1], own = ch === "direct";
    S.orders.push({ id: 0, t: now.getTime() - m * 60e3, pay: own ? "cash" : "card", disc: 0, lines: ids.map(id => [id, 1, items.find(x => x.id === id).price, costs[id]]), by: "demo", st, type: "deliv", ds: dsx,
      dl: { ch, name: own ? c.name : "", phone: own ? c.phone : "", addr: own ? c.addr : "", note: "", zone: own ? "z2" : "", fee: own ? 3.5 : 0, eta: own ? 35 : 0, com: own ? 0 : 30, cod: own, ref: own ? "" : "4821", cr: dsx === "out" ? "k1" : "", tout: dsx === "out" ? now.getTime() - 6 * 60e3 : 0, tdone: 0 } }); });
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
const orderTotal = o => o.lines.reduce((a, [, q, p]) => a + q * p, 0) * (1 - o.disc / 100) + (o.dl?.fee || 0);
function stats(a, b) {
  const o = S.orders.filter(x => !x.void && x.t >= +a && x.t <= +b);
  let gross = 0, cogs = 0, cash = 0, card = 0, fees = 0, coms = 0, ndel = 0; const per = {}, byDay = {}, byCat = {}, heat = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const x of o) {
    const f = 1 - x.disc / 100; let g = 0, c = 0;
    for (const [id, q, p, cs] of x.lines) {
      g += p * q * f; c += cs * q;
      const k = per[id] || (per[id] = { q: 0, rev: 0, cost: 0 }); k.q += q; k.rev += p * q * f; k.cost += cs * q;
      const cat = ITEM(id)?.cat || "?", bc = byCat[cat] || (byCat[cat] = { rev: 0, cost: 0, q: 0 }); bc.rev += p * q * f; bc.cost += cs * q; bc.q += q;
    }
    if (x.dl) { g += x.dl.fee; fees += x.dl.fee; coms += g * x.dl.com / 100; ndel++; }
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
  const grossProfit = netRev - cogs - wst, netProfit = grossProfit - opex - coms;
  return { fees, coms, ndel, o, n: o.length, gross, netRev, vatOut, vatIn, purch, cogs, wst, opex, grossProfit, netProfit, cash, card, per, byDay, byCat, heat, days, fc: netRev ? cogs / netRev : 0, gm: netRev ? grossProfit / netRev : 0, avg: o.length ? gross / o.length : 0 };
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
  orders: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2z"/><path d="M9 7.5h6M9 11.5h6M9 15.5h3.5"/>',
  dlv: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  a_over: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>', a_tasks: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="m8 12 2.5 2.5L16 9M8 2v4M16 2v4"/>',
  a_users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.7 2.7 2.4 3 5.2"/>', a_roles: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
  a_clients: '<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6M3 21h18"/>', a_support: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8.5 10h7M8.5 13.5h4"/>',
  a_ann: '<path d="M4 10v4h3l6 4V6L7 10zM17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11"/>', a_mod: '<path d="M4 21V4M4 4h12l-2 4 2 4H4"/>',
  a_fin: '<path d="M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>', a_bill: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  a_log: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>', a_int: '<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5"/>',
  a_sys: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01"/>', team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.7.7 2.7 2.4 3 5.2"/>',
};
const XI = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>', SI = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="color:var(--mute);flex:none"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const catColor = id => PAL[Math.max(0, S.cats.findIndex(c => c.id === id)) % PAL.length];
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const ROLE = { owner: ["dash", "pos", "kds", "dlv", "orders", "menu", "stock", "purchases", "waste", "expenses", "reports", "team", "settings"], manager: ["dash", "pos", "kds", "dlv", "orders", "menu", "stock", "purchases", "waste"], cashier: ["pos", "kds", "dlv", "shift"] };
const APAGES = ["a_over", "a_tasks", "a_users", "a_roles", "a_clients", "a_support", "a_ann", "a_mod", "a_fin", "a_bill", "a_log", "a_int", "a_sys"];
ROLE.super = APAGES.slice(); const ROLE0 = JSON.parse(JSON.stringify(ROLE));
const NAVG = [["g_plat", ["a_over", "a_tasks"]], ["g_ops", ["dash", "pos", "kds", "dlv", "orders", "shift"]], ["g_stock", ["menu", "stock", "purchases", "waste"]], ["g_money", ["expenses", "reports"]], ["g_people", ["a_users", "a_roles", "a_clients", "a_support", "a_ann"]], ["g_biz", ["a_mod", "a_fin", "a_bill"]], ["g_sys", ["team", "a_log", "a_int", "a_sys", "settings"]]];
const WHO = { super: ["Midnight Ghost Studio", "Midnight Ghost Studio", "Midnight Ghost Studio"], owner: ["ნიკა ბერიძე", "Alex Morgan", "Camille Laurent"], manager: ["ანა გელაშვილი", "Sam Rivera", "Julie Martin"], cashier: ["ლუკა მამულაშვილი", "Leo Bennett", "Hugo Bernard"] };
const who = () => CLOUD ? ME.name : WHO[role][LANG === "ka" ? 0 : LANG === "fr" ? 2 : 1];
let role = localStorage.getItem(KEY + "-role") || "owner", page = "dash", per = "d30";
if (!ROLE[role]) role = "owner";
function toast(m, c = "var(--green)") { const x = document.createElement("div"); x.className = "toast"; x.innerHTML = `<i style="background:${c}"></i><span></span>`; x.lastChild.textContent = m; $("#toasts").append(x); setTimeout(() => { x.style.transition = "opacity .4s"; x.style.opacity = 0; setTimeout(() => x.remove(), 400); }, 2600); }
const nm = o => o ? (o.name?.[LANG] || (LANG === "ka" ? o.name?.ka || o.name?.en : o.name?.en || o.name?.ka) || o.name?.fr || "?") : "?";
const catOf = id => S.cats.find(c => c.id === id);

function shell() {
  document.documentElement.lang = LANG;
  $("#bizName").textContent = role === "super" ? "Ghostdesk" : S.cfg.name; $("#bizSub").textContent = role === "super" ? "Midnight Ghost Studio · " + t("super") : "Ghostdesk · " + (L("რესტორნის მართვა", "restaurant OS", "gestion de restaurant"));
  const low = S.ings.filter(g => stockState(g) !== "ok").length;
  const BD = { stock: low, ...(AD ? adminBadges() : {}) };
  $("#nav").innerHTML = NAVG.map(([g, ps]) => { const vis = ps.filter(p => ROLE[role].includes(p)); return vis.length ? `<h6>${t(g)}</h6>` + vis.map(p => `<a href="#${p}" class="${p === page ? "on" : ""}">${ico(p)}${t(p)}${BD[p] ? `<span class="badge${p.startsWith("a_") ? " soft" : ""}">${BD[p]}</span>` : ""}</a>`).join("") : ""; }).join("");
  const ab = $("#annbar"), dis = JSON.parse(localStorage.getItem(KEY + "-anndis") || "[]"), list = (ANNS || []).filter(a => !dis.includes(a.id) && role !== "super");
  ab.hidden = !list.length; ab.innerHTML = list.map(a => `<div class="ann ${a.level}"><b>${esc(a.title)}</b><span>${esc(a.body)}</span><button class="btn sm g" data-ad="${esc(a.id)}" aria-label="${t("close")}">${XI}</button></div>`).join("");
  ab.onclick = e => { const b = e.target.closest("[data-ad]"); if (!b) return; localStorage.setItem(KEY + "-anndis", JSON.stringify([...dis, b.dataset.ad])); shell(); };
  const db = $("#demobar"); db.hidden = CLOUD;
  if (!CLOUD) { db.innerHTML = `<span class="dtag">${t("demo_bar")}</span><span class="lab">${t("demo_view")}</span><div class="seg" id="dseg">${["owner", "manager", "cashier", "super"].map(r => `<button data-r="${r}" class="${r === role ? "on" : ""}">${t(r)}</button>`).join("")}</div>
      <div class="r"><button class="btn sm g" id="dreset" title="${t("demo_reset")}">${t("demo_reset")}</button><button class="btn sm" id="dacc">${t("demo_acc")}</button><button class="btn sm g" id="dexit">${t("demo_exit")}</button></div>`;
    $("#dseg").onclick = e => { const b = e.target.closest("button[data-r]"); if (!b) return; role = b.dataset.r; localStorage.setItem(KEY + "-role", role); go(ROLE[role].includes(page) ? page : ROLE[role][0]); };
    $("#dreset").onclick = () => enterDemo(role, true);
    $("#dacc").onclick = () => { localStorage.removeItem(MODEK); showAuth("signup"); };
    $("#dexit").onclick = () => { localStorage.removeItem(MODEK); showAuth("login"); }; }
  $("#roles").hidden = true;
  $("#roles").innerHTML = CLOUD ? "" : ["owner", "manager", "cashier"].map(r => `<button data-r="${r}" class="${r === role ? "on" : ""}">${t(r)}</button>`).join("");
  const w = who();
  $("#me").innerHTML = `<span class="av">${esc(w.split(" ").map(s => s[0]).join("").slice(0, 2))}</span><div style="min-width:0;flex:1"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(w)}</b><small>${t(role)}${CLOUD ? "" : " · " + t("demo_short")}</small></div>${CLOUD ? `<button class="btn sm g" id="so" title="${t("signout")}">${t("signout")}</button>` : ""}`;
  if (CLOUD) $("#so").onclick = () => signOut();
  $$("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
}
const SUB = { dlv: "sub_dlv", a_over: "sa_over", a_tasks: "sa_tasks", a_users: "sa_users", a_roles: "sa_roles", a_clients: "sa_clients", a_support: "sa_support", a_ann: "sa_ann", a_mod: "sa_mod", a_fin: "sa_fin", a_bill: "sa_bill", a_log: "sa_log", a_int: "sa_int", a_sys: "sa_sys", kds: "sub_kds", orders: "sub_orders", dash: "sub_dash", pos: "sub_pos", menu: "sub_menu", stock: "sub_stock", purchases: "sub_pur", waste: "sub_waste", expenses: "sub_exp", reports: "sub_rep", settings: "sub_set", shift: "sub_shift", team: "sub_team" };
function go(p) {
  if (!ROLE[role].includes(p)) p = ROLE[role][0];
  page = p; closeDrawer(); document.body.classList.remove("nav");
  shell();
  $("#title").textContent = t(p); $("#subtitle").textContent = t(SUB[p]);
  $("#topR").innerHTML = ""; $("#view").innerHTML = "";
  posRefresh = null; fitPos.done = false; document.body.classList.remove("posfit");
  VIEWS[p](); applyDev();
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
  const W = 760, H = 230, L = 46, B = 24, Tp = 10, gid = Math.random().toString(36).slice(2, 7);
  const max = Math.max(1, ...rows.flatMap(r => series.map(s => r[s.k]))) * 1.1, big = max > 5000;
  const x = i => L + i * (W - L - 6) / Math.max(1, rows.length - 1), y = v => Tp + (1 - v / max) * (H - Tp - B);
  const p = k => rows.map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r[k]).toFixed(1)}`).join("");
  const step = Math.ceil(rows.length / 7);
  host.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}">${[0, .25, .5, .75, 1].map(f => `<line class="gl" x1="${L}" x2="${W}" y1="${y(max * f)}" y2="${y(max * f)}"/><text class="ax" x="${L - 6}" y="${y(max * f) + 3}" text-anchor="end">${fmt(max * f / (big ? 1000 : 1), big ? 1 : 0)}${big ? "K" : ""}</text>`).join("")}
    ${rows.map((r, i) => i % step === 0 || i === rows.length - 1 ? `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${days[i].slice(8)}.${days[i].slice(5, 7)}</text>` : "").join("")}
    <defs>${series.map((s, i) => `<linearGradient id="lg${gid}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".34"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient>`).join("")}</defs>
    ${series.map((s, i) => `<path d="${p(s.k)} L${x(rows.length - 1)},${H - B} L${L},${H - B}Z" fill="url(#lg${gid}${i})"/><path class="ln" style="--glow:${s.c}99" d="${p(s.k)}" fill="none" stroke="${s.c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}
    ${series.map((s, i) => `<circle class="pt" data-i="${i}" r="5" fill="#0d0b1c" stroke="${s.c}" stroke-width="2.5" cx="0" cy="0" opacity="0"/>`).join("")}
    <line class="cl" y1="${Tp}" y2="${H - B}" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 4" opacity="0"/><rect class="hit" x="${L}" y="0" width="${W - L}" height="${H}" fill="transparent"/></svg><div class="tip"></div>`;
  const svg = $("svg", host), tip = $(".tip", host), cl = $(".cl", host), hit = $(".hit", host);
  hit.onpointermove = e => { const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(rows.length - 1, Math.round(((e.clientX - r.left) / r.width * W - L) / ((W - L - 6) / Math.max(1, rows.length - 1)))));
    cl.setAttribute("x1", x(i)); cl.setAttribute("x2", x(i)); cl.setAttribute("opacity", 1);
    $$(".pt", svg).forEach(c => { const sr = series[+c.dataset.i]; c.setAttribute("cx", x(i)); c.setAttribute("cy", y(rows[i][sr.k])); c.setAttribute("opacity", 1); });
    tip.style.left = x(i) / W * 100 + "%"; tip.style.top = y(rows[i][series[0].k]) / H * r.height + "px"; tip.style.opacity = 1;
    tip.innerHTML = `<b>${days[i]}</b><br>${series.map(s => `<span style="color:${s.c}">●</span> ${s.l}: ${money(rows[i][s.k], 0)}`).join("<br>")}`; };
  hit.onpointerleave = () => { tip.style.opacity = 0; cl.setAttribute("opacity", 0); $$(".pt", svg).forEach(c => c.setAttribute("opacity", 0)); };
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
let cart = {}, posCat = "all", posDisc = 0, posType = "here", posTable = "", posNote = "", posDl = { ch: "direct", phone: "", name: "", addr: "", zone: "", cod: false, ref: "" };
const dlOwn = ch => ch === "direct" || ch === "web";
const custBy = ph => { const d = (ph || "").replace(/\D/g, ""); return d.length >= 6 ? (S.custs || []).find(c => c.phone.replace(/\D/g, "").endsWith(d.slice(-9))) : null; };
VIEWS.pos = function () {
  const cats = [{ id: "all", name: { ka: t("all"), en: t("all"), fr: t("all") } }, ...S.cats];
  $("#view").innerHTML = `<div class="pos"><div><div class="cats" id="pcats">${cats.map(c => `<button data-c="${c.id}" class="${c.id === posCat ? "on" : ""}">${c.id === "all" ? "" : `<span class="cdot" style="width:8px;height:8px;border-radius:50%;background:${catColor(c.id)}"></span>`}${esc(nm(c))}</button>`).join("")}</div><div class="tiles" id="tiles"></div></div>
    <div class="card cart"><div class="ch"><div><h3>${t("cart")} <span class="num" id="ono" style="color:var(--mute)">#${S.counter}</span></h3></div><button class="r btn sm g" id="clr">${t("clear")}</button></div>
    <div class="seg otype" id="otype">${OT.map(k => `<button data-k="${k}" class="${k === posType ? "on" : ""}">${t("t_" + k)}</button>`).join("")}</div>
    <div class="ometa"><input class="in" id="otable" placeholder="${t("table")}" maxlength="12" inputmode="numeric" value="${esc(posTable)}" ${posType === "here" ? "" : "hidden"}><input class="in" id="onote" placeholder="${t("kitchen_note")}…" maxlength="160" value="${esc(posNote)}"></div>
    <div class="dlbox" id="dlbox" ${posType === "deliv" ? "" : "hidden"}><select class="in" id="dlch">${CHN.map(c => `<option value="${c}" ${c === posDl.ch ? "selected" : ""}>${t("ch_" + c)}</option>`).join("")}</select>
      <div id="dlown" ${dlOwn(posDl.ch) ? "" : "hidden"}><div class="fr2"><input class="in" id="dlph" type="tel" placeholder="${t("phone")} *" value="${esc(posDl.phone)}" autocomplete="off"><input class="in" id="dlnm" placeholder="${t("name")}" value="${esc(posDl.name)}"></div>
        <input class="in" id="dladdr" placeholder="${t("address")} *" value="${esc(posDl.addr)}"><div class="fr2"><select class="in" id="dlzone"><option value="">${t("zone")} —</option>${(S.zones || []).filter(z => z.active).map(z => `<option value="${z.id}" ${z.id === posDl.zone ? "selected" : ""}>${esc(z.name)} · ${money(z.fee)}</option>`).join("")}</select>
        <label class="chk"><input type="checkbox" id="dlcod" ${posDl.cod ? "checked" : ""}> ${t("cod")}</label></div><small class="note" id="dlhint"></small></div>
      <div id="dlplat" ${dlOwn(posDl.ch) ? "hidden" : ""}><input class="in" id="dlref" placeholder="${t("dl_ref")}" maxlength="40" value="${esc(posDl.ref)}"><small class="note">${t("dl_plat_note")}</small></div></div>
    <ul class="cl" id="cl"></ul><div id="tots"></div>
    <div class="grid g2" style="margin-top:10px"><button class="btn lg" id="payCard">${t("pay_card")}</button><button class="btn lg g" id="payCash">${t("pay_cash")}</button></div></div></div>
    <div class="mbar hide" id="mbar"><div><small id="mbn"></small><b class="num" id="mbt"></b></div><button class="btn" id="mbgo">${t("cart")} ↓</button></div>`;
  const drawTiles = () => {
    $("#tiles").innerHTML = S.items.filter(i => i.active && (posCat === "all" || i.cat === posCat)).map(i => { const n = canMake(i) - (cart[i.id] || 0); return `<button class="tile ${n < 0 || canMake(i) <= 0 ? "out" : ""}" data-id="${i.id}"><span class="cdot" style="background:${catColor(i.cat)}"></span><b>${esc(nm(i))}</b><span class="p num">${money(i.price)}</span>${cart[i.id] ? `<span class="q">${cart[i.id]}</span>` : ""}${n <= 5 ? `<span class="lo tag ${n <= 0 ? "bad" : "warn"}">${n <= 0 ? t("out") : n + " " + t("left")}</span>` : ""}</button>`; }).join("") || `<p class="empty">—</p>`;
  };
  const drawCart = () => {
    const ids = Object.keys(cart).filter(k => cart[k] > 0 && ITEM(k));
    $("#cl").innerHTML = ids.length ? ids.map(id => { const i = ITEM(id); return `<li><span class="cdot v" style="background:${catColor(i.cat)}"></span><div class="nm"><b>${esc(nm(i))}</b><small class="num">${money(i.price)}</small></div><div class="stepper"><button data-d="-1" data-id="${id}" aria-label="−">−</button><span class="num">${cart[id]}</span><button data-d="1" data-id="${id}" aria-label="+">+</button></div><b class="num" style="width:74px;text-align:right">${money(i.price * cart[id])}</b></li>`; }).join("") : `<li class="empty" style="display:block">${t("empty_cart")}</li>`;
    const zone = posType === "deliv" && dlOwn(posDl.ch) ? (S.zones || []).find(z => z.id === posDl.zone) : null, fee = zone ? zone.fee : 0;
    const sub = ids.reduce((a, id) => a + ITEM(id).price * cart[id], 0), tot = sub * (1 - posDisc / 100) + fee, vat = tot - net(tot);
    $("#tots").innerHTML = `<div class="tot" style="margin-top:8px"><span>${t("subtotal")}</span><span class="num">${money(sub)}</span></div>
      <div class="tot"><span>${t("discount")}</span><span class="seg" id="disc">${[0, 5, 10, 15].map(d => `<button data-d="${d}" class="${d === posDisc ? "on" : ""}">${d}%</button>`).join("")}</span></div>
      ${fee ? `<div class="tot"><span>${t("dl_fee")} · ${esc(zone.name)}</span><span class="num">${money(fee)}</span></div>` : ""}${zone && zone.min && sub < zone.min ? `<div class="tot" style="color:var(--amber)"><span>${t("dl_min")}</span><span class="num">${money(zone.min)}</span></div>` : ""}
      <div class="tot"><span>${t("vat")} ${S.cfg.vat}% (${t("incl")})</span><span class="num">${money(vat)}</span></div><div class="tot big"><span>${t("total")}</span><span class="num">${money(tot)}</span></div>`;
    $("#payCard").disabled = $("#payCash").disabled = !ids.length;
    const cnt = ids.reduce((a, id) => a + cart[id], 0); $("#mbar").classList.toggle("hide", !cnt); $("#mbn").textContent = `${cnt} × · ${t("total")}`; $("#mbt").textContent = money(tot);
  };
  drawTiles(); drawCart(); posRefresh = () => { if ($("#tiles")) { drawTiles(); drawCart(); } };
  $("#topR").innerHTML = `<button class="btn sm g" id="devb" title="${L("ეს მოწყობილობა", "This device", "Cet appareil")}">${DEVI}<span>${L("ტერმინალი", "Terminal", "Terminal")}</span></button>`; $("#devb").onclick = deviceDlg;
  requestAnimationFrame(fitPos);
  $("#pcats").onclick = e => { const b = e.target.closest("button"); if (!b) return; posCat = b.dataset.c; $$("#pcats button").forEach(x => x.classList.toggle("on", x === b)); drawTiles(); $("#tiles").scrollTop = 0; };
  $("#tiles").onclick = e => { const b = e.target.closest(".tile"); if (!b) return; cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1; drawTiles(); drawCart(); };
  $("#cl").onclick = e => { const b = e.target.closest("button[data-d]"); if (!b) return; const id = b.dataset.id; cart[id] = Math.max(0, (cart[id] || 0) + +b.dataset.d); if (!cart[id]) delete cart[id]; drawTiles(); drawCart(); };
  $("#tots").onclick = e => { const b = e.target.closest("#disc button"); if (!b) return; posDisc = +b.dataset.d; drawCart(); };
  $("#clr").onclick = () => { cart = {}; posDisc = 0; posTable = posNote = ""; $("#otable").value = $("#onote").value = ""; drawTiles(); drawCart(); };
  $("#otype").onclick = e => { const b = e.target.closest("button"); if (!b) return; posType = b.dataset.k; $$("#otype button").forEach(x => x.classList.toggle("on", x === b)); $("#otable").hidden = posType !== "here"; $("#dlbox").hidden = posType !== "deliv"; drawCart(); fitPos(); };
  const dlRead = () => { posDl = { ch: $("#dlch").value, phone: $("#dlph").value, name: $("#dlnm").value, addr: $("#dladdr").value, zone: $("#dlzone").value, cod: $("#dlcod").checked, ref: $("#dlref").value }; };
  $("#dlbox").addEventListener("input", e => { dlRead();
    if (e.target.id === "dlph") { const c = custBy(posDl.phone); $("#dlhint").textContent = c ? `${t("dl_known")} · ${c.n} ${t("orders").toLowerCase()}` : "";
      if (c) { if (!$("#dlnm").value) $("#dlnm").value = c.name; if (!$("#dladdr").value) $("#dladdr").value = c.addr; if (!$("#dlzone").value && c.zone) $("#dlzone").value = c.zone; dlRead(); } }
    drawCart(); });
  $("#dlch").onchange = () => { dlRead(); $("#dlown").hidden = !dlOwn(posDl.ch); $("#dlplat").hidden = dlOwn(posDl.ch); drawCart(); };
  $("#otable").oninput = e => posTable = e.target.value; $("#onote").oninput = e => posNote = e.target.value;
  const pay = async method => {
    const ids = Object.keys(cart).filter(k => cart[k] > 0 && ITEM(k)); if (!ids.length) return;
    let o, offline = false, dl = null;
    if (posType === "deliv") { dlRead(); const own = dlOwn(posDl.ch), z = own ? (S.zones || []).find(x => x.id === posDl.zone) : null, sub = ids.reduce((a, id) => a + ITEM(id).price * cart[id], 0);
      if (own && (!PH(posDl.phone) || !posDl.addr.trim())) { toast(t("dl_need"), "var(--red)"); $(PH(posDl.phone) ? "#dladdr" : "#dlph").focus(); return; }
      if (z && z.min && sub < z.min) { toast(`${t("dl_min")}: ${money(z.min)}`, "var(--red)"); return; }
      dl = { ch: posDl.ch, name: own ? posDl.name.trim().slice(0, 80) : "", phone: own ? PH(posDl.phone) : "", addr: own ? posDl.addr.trim().slice(0, 200) : "", note: posNote.trim().slice(0, 160), zone: z ? z.id : "", fee: z ? z.fee : 0, eta: z ? z.eta : 0, com: own ? 0 : (S.cfg.com?.[posDl.ch] || 0), cod: own && posDl.cod, ref: own ? "" : posDl.ref.trim().slice(0, 40), cr: "", tout: 0, tdone: 0 }; }
    const meta = { type: posType, ...(dl ? { dl } : {}), ...(posType === "here" && posTable.trim() ? { table: posTable.trim().slice(0, 12) } : {}), ...(posNote.trim() ? { note: posNote.trim().slice(0, 160) } : {}) };
    const mk = id => ({ id, t: Date.now(), pay: method, disc: posDisc, lines: ids.map(i => [i, cart[i], ITEM(i).price, r2(itemCost(ITEM(i)))]), by: who(), st: "new", ...meta, ...(dl ? { ds: "wait" } : {}) });
    if (!CLOUD) { o = mk(S.counter++); ids.forEach(id => deduct(ITEM(id), cart[id])); S.orders.push(o); if (dl && dl.phone) saveCust(dl); save(); }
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
    cart = {}; posDisc = 0; posTable = posNote = ""; if (dl) posDl = { ch: posDl.ch, phone: "", name: "", addr: "", zone: "", cod: false, ref: "" };
    receipt(o, true); $("#otable").value = $("#onote").value = ""; if (dl) { ["#dlph", "#dlnm", "#dladdr", "#dlref"].forEach(k => $(k).value = ""); $("#dlzone").value = ""; $("#dlcod").checked = false; $("#dlhint").textContent = ""; } drawTiles(); drawCart(); shell(); $("#ono").textContent = "#" + S.counter;
    offline ? toast(`#${o.id} · ${t("off_saved")}`, "var(--amber)") : toast(`#${o.id} · ${t("paid")} ${money(orderTotal(o))} · ${t("deducted")}`);
    const lowNow = S.ings.filter(g => stockState(g) !== "ok").length; if (lowNow && role !== "cashier") setTimeout(() => toast(`${t("lowstock")}: ${lowNow}`, "var(--amber)"), 400);
  };
  $("#payCard").onclick = () => pay("card"); $("#payCash").onclick = () => pay("cash");
  $("#mbgo").onclick = () => $(".cart").scrollIntoView({ behavior: "smooth" });
  new IntersectionObserver(([en]) => $("#mbar") && $("#mbar").style.setProperty("visibility", en.isIntersecting ? "hidden" : "visible")).observe($(".cart"));
};
function receipt(o, fresh) {
  const g = o.lines.reduce((a, [, q, p]) => a + q * p, 0), tot = g * (1 - o.disc / 100) + (o.dl?.fee || 0);
  const html = `<div class="receipt${DEV.paper === "a4" ? "" : " th"}">${o.void ? `<div class="rvoid">${t("voided")} · ${esc(o.void.reason)}</div>` : ""}<div style="text-align:center"><b>${esc(S.cfg.name)}</b><br>${new Date(o.t).toLocaleString(L("ka-GE", "en-GB", "fr-FR"))}<br>${t("order")} #${esc(o.id)}${o.pending ? ` · ${t("off_tag")}` : ""}<br>${t("t_" + o.type)}${o.table ? ` · ${t("table")} ${esc(o.table)}` : ""}${o.dl ? ` · ${t("ch_" + o.dl.ch)}${o.dl.ref ? " " + esc(o.dl.ref) : ""}` : ""}</div>${o.dl && o.dl.addr ? `<hr><div><b>${esc(o.dl.name)}</b> · ${esc(o.dl.phone)}<br>${esc(o.dl.addr)}</div>` : ""}<hr>
    ${o.lines.map(([id, q, p]) => `<div class="l"><span>${q} × ${esc(nm(ITEM(id)))}</span><span>${money(q * p)}</span></div>`).join("")}<hr>
    ${o.disc ? `<div class="l"><span>${t("discount")} ${o.disc}%</span><span>−${money(g - (tot - (o.dl?.fee || 0)))}</span></div>` : ""}${o.dl?.fee ? `<div class="l"><span>${t("dl_fee")}</span><span>${money(o.dl.fee)}</span></div>` : ""}<div class="l"><span>${t("vat")} ${S.cfg.vat}% (${t("incl")})</span><span>${money(tot - net(tot))}</span></div>
    <div class="l" style="font-weight:700;font-size:15px"><span>${t("total")}</span><span>${money(tot)}</span></div><div class="l"><span>${t(o.pay)}</span><span>${o.dl?.cod && o.ds !== "done" ? t("cod_collect") : t("paid")}</span></div>${o.note ? `<hr><div>${t("note")}: ${esc(o.note)}</div>` : ""}<hr><div style="text-align:center">${t("thanks")}</div></div>`;
  const canVoid = role !== "cashier" && !o.void && !o.pending;
  dlg(`<h3>${t("receipt")}</h3>${html}<div class="row">${canVoid ? `<button class="btn red" id="rv" style="margin-right:auto">${t("void")}</button>` : ""}<button class="btn g" id="rp">${t("print")}</button><button class="btn" id="rx">${t("close")}</button></div>`, d => {
    $("#rx", d).onclick = () => d.close(); if (canVoid) $("#rv", d).onclick = () => { d.close(); voidOrder(o); }; $("#rp", d).onclick = () => printHtml(html);
    if (fresh && DEV.autoprint) setTimeout(() => printHtml(html), 60);
  });
}


/* ============ this device: terminal / tablet settings (stored on the device only) ============ */
const DEVK = "ghostdesk-dev";
const DEV = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(DEVK) || "{}") || {}; } catch (_) {}
  const pick = (v, ok, def) => ok.includes(v) ? v : def;
  return { paper: pick(d.paper, ["80", "58", "a4"], "80"), autoprint: d.autoprint === true, wake: d.wake !== false, lite: pick(d.lite, ["auto", "on", "off"], "auto"), rail: pick(d.rail, ["auto", "on", "off"], "auto"), touch: pick(d.touch, ["auto", "on", "off"], "auto"), scan: d.scan !== false }; })();
const saveDev = () => { localStorage.setItem(DEVK, JSON.stringify(DEV)); applyDev(); };
const isTouch = () => matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0;
const lowPower = () => (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 && isTouch());
function applyDev() {
  const b = document.body, w = innerWidth, touch = DEV.touch === "on" || (DEV.touch === "auto" && isTouch());
  b.classList.toggle("touch", touch);
  b.classList.toggle("lite", DEV.lite === "on" || (DEV.lite === "auto" && !!lowPower()));
  b.classList.toggle("rail", w > 860 && (DEV.rail === "on" || (DEV.rail === "auto" && touch && w < 1280)));
  let st = $("#pagesz"); if (!st) { st = document.createElement("style"); st.id = "pagesz"; document.head.append(st); }
  st.textContent = DEV.paper === "a4" ? "@page{margin:12mm}" : `@page{size:${DEV.paper}mm auto;margin:0}#printArea{--pw:${DEV.paper === "58" ? "48mm" : "72mm"}}@media print{#printArea{padding:2mm 0!important}}`;
  fitPos(); wake();
}
function fitPos() {
  const p = $(".pos"), on = !!p && innerWidth > 860 && innerHeight >= 420;
  document.body.classList.toggle("posfit", on); if (!p) return; p.classList.toggle("fit", on);
  if (!on) return;
  // short screens (terminals with banners above the till): the till takes the whole screen and the page scrolls to it once
  let h = innerHeight - (p.getBoundingClientRect().top + scrollY) - 12, full = h < 440;
  if (full) h = innerHeight - 16;
  p.style.setProperty("--posh", h + "px");
  if (full && !fitPos.done) { fitPos.done = true; setTimeout(() => { const q = $(".pos.fit"); if (q) scrollTo({ top: q.getBoundingClientRect().top + scrollY - 8 }); }, 30); }
}
addEventListener("resize", () => { clearTimeout(fitPos.t); fitPos.t = setTimeout(applyDev, 120); });
// keep the screen on while the till or kitchen screen is open
let wakeLock = null;
async function wake() {
  const want = DEV.wake && S && document.visibilityState === "visible" && $("#authv").hidden;
  try { if (want && !wakeLock && "wakeLock" in navigator) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
    else if (!want && wakeLock) { await wakeLock.release(); wakeLock = null; } } catch (_) { wakeLock = null; }
}
document.addEventListener("visibilitychange", wake);
const fsOn = () => !!document.fullscreenElement;
async function toggleFs() { try { fsOn() ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch (_) { toast(L("სრული ეკრანი ამ მოწყობილობაზე მიუწვდომელია", "Full screen isn't available on this device", "Plein écran indisponible sur cet appareil"), "var(--amber)"); } }
let installEv = null; addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEv = e; });
addEventListener("appinstalled", () => { installEv = null; toast(L("აპი დაინსტალირდა", "App installed", "Application installée")); });
const standalone = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches;
// USB / Bluetooth barcode scanners type the code fast and press Enter
const scanBuf = { s: "", t: 0, from: null };
document.addEventListener("keydown", e => {
  if (!DEV.scan || !S || !$("#authv").hidden || e.ctrlKey || e.metaKey || e.altKey || $("#drawer").classList.contains("open") || $("#dlg").open) return;
  const now = performance.now(), gap = now - scanBuf.t; scanBuf.t = now;
  if (e.key === "Enter") { const code = scanBuf.s; scanBuf.s = "";
    if (code.length >= 4 && gap < 80) { const tgt = e.target; if (tgt && tgt.matches && tgt.matches("input,textarea") && tgt === scanBuf.from) { tgt.value = tgt.value.slice(0, Math.max(0, tgt.value.length - code.length)); tgt.dispatchEvent(new Event("input", { bubbles: true })); }
      if (onScan(code)) { e.preventDefault(); e.stopPropagation(); } }
    return; }
  if (e.key.length !== 1) return;
  if (gap > 80) { scanBuf.s = ""; scanBuf.from = e.target; }
  scanBuf.s = (scanBuf.s + e.key).slice(-48);
}, true);
function onScan(code) {
  const c = code.trim(), it = S.items.find(i => i.bc && i.bc === c);
  if (!it) { toast(`${L("შტრიხკოდი ვერ მოიძებნა", "Barcode not found", "Code-barres inconnu")}: ${c}`, "var(--amber)"); return true; }
  if (!it.active) { toast(`${nm(it)} · ${L("გამორთულია", "inactive", "inactif")}`, "var(--amber)"); return true; }
  if (!ROLE[role].includes("pos")) return false;
  cart[it.id] = (cart[it.id] || 0) + 1;
  if (page === "pos" && posRefresh) posRefresh(); else go("pos");
  toast(`+1 ${nm(it)}`); return true;
}
let posRefresh = null;
function deviceDlg() {
  const seg = (k, opts) => `<div class="seg" data-dev="${k}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(DEV[k]) === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const AUTO = L("ავტო", "Auto", "Auto"), ON = L("ჩართ.", "On", "Oui"), OFF = L("გამორთ.", "Off", "Non");
  const row = (title, sub, ctl) => `<div class="devrow"><div><b>${title}</b><small>${sub}</small></div>${ctl}</div>`;
  dlg(`<h3>${L("ეს მოწყობილობა", "This device", "Cet appareil")}</h3><p class="note" style="margin:4px 0 8px">${L("პარამეტრები ინახება მხოლოდ ამ ტერმინალზე ან პლანშეტზე.", "These settings are saved on this terminal or tablet only.", "Ces réglages sont enregistrés sur ce terminal ou cette tablette uniquement.")}</p>
    ${row(L("ჩეკის ქაღალდი", "Receipt paper", "Papier ticket"), L("თერმული პრინტერი 80 ან 58 მმ, ან ჩვეულებრივი A4", "Thermal printer 80 or 58 mm, or regular A4", "Imprimante thermique 80 ou 58 mm, ou A4"), seg("paper", [["80", "80 mm"], ["58", "58 mm"], ["a4", "A4"]]))}
    ${row(L("ჩეკის ავტომატური ბეჭდვა", "Print receipt automatically", "Imprimer le ticket automatiquement"), L("გადახდისთანავე იხსნება ბეჭდვა", "Opens printing right after payment", "Lance l'impression dès le paiement"), seg("autoprint", [["true", ON], ["false", OFF]]))}
    ${row(L("ეკრანი არ ჩაქრეს", "Keep screen on", "Garder l'écran allumé"), L("სალაროსა და სამზარეულოს ეკრანისთვის", "For the till and the kitchen screen", "Pour la caisse et l'écran cuisine"), seg("wake", [["true", ON], ["false", OFF]]))}
    ${row(L("შტრიხკოდის სკანერი", "Barcode scanner", "Lecteur de codes-barres"), L("USB ან Bluetooth სკანერი პროდუქტს კალათაში ამატებს", "A USB or Bluetooth scanner adds the item to the cart", "Un lecteur USB ou Bluetooth ajoute l'article au panier"), seg("scan", [["true", ON], ["false", OFF]]))}
    ${row(L("სენსორული რეჟიმი", "Touch mode", "Mode tactile"), L("დიდი ღილაკები თითისთვის", "Bigger buttons for fingers", "Boutons plus grands pour les doigts"), seg("touch", [["auto", AUTO], ["on", ON], ["off", OFF]]))}
    ${row(L("კომპაქტური მენიუ", "Compact menu", "Menu compact"), L("მხოლოდ ხატულები, მეტი ადგილი სალაროსთვის", "Icons only, more room for the till", "Icônes seules, plus de place pour la caisse"), seg("rail", [["auto", AUTO], ["on", ON], ["off", OFF]]))}
    ${row(L("მსუბუქი რეჟიმი", "Light mode for older devices", "Mode léger pour appareils modestes"), L("ანიმაციისა და ბუნდოვანი ეფექტების გარეშე", "No animations or blur effects", "Sans animations ni effets de flou"), seg("lite", [["auto", AUTO], ["on", ON], ["off", OFF]]))}
    <div class="row" style="flex-wrap:wrap"><button class="btn g" id="dvfs">${fsOn() ? L("სრული ეკრანიდან გამოსვლა", "Exit full screen", "Quitter le plein écran") : L("სრული ეკრანი", "Full screen", "Plein écran")}</button>${installEv && !standalone() ? `<button class="btn g" id="dvin">${L("აპის დაყენება", "Install app", "Installer l'application")}</button>` : ""}<button class="btn g" id="dvtp">${L("სატესტო ჩეკი", "Test receipt", "Ticket de test")}</button><button class="btn" id="dvx" style="margin-left:auto">${t("close")}</button></div>
    ${standalone() ? "" : `<p class="note" style="margin-top:8px">${L("Android: Chrome მენიუ ⋮ → „მთავარ ეკრანზე დამატება“ — Ghostdesk გაიხსნება როგორც ცალკე აპი.", "Android: Chrome menu ⋮ → “Add to Home screen” — Ghostdesk then opens as its own app.", "Android : menu Chrome ⋮ → « Ajouter à l'écran d'accueil » — Ghostdesk s'ouvre alors comme une application.")}</p>`}`, d => {
    d.onclick = e => { const b = e.target.closest("[data-dev] button"); if (!b) return; const k = b.parentElement.dataset.dev, v = b.dataset.v;
      DEV[k] = v === "true" ? true : v === "false" ? false : v; saveDev(); $$("button", b.parentElement).forEach(x => x.classList.toggle("on", x === b)); };
    $("#dvx", d).onclick = () => d.close();
    $("#dvfs", d).onclick = async () => { await toggleFs(); d.close(); };
    if ($("#dvin", d)) $("#dvin", d).onclick = async () => { d.close(); installEv.prompt(); await installEv.userChoice.catch(() => {}); installEv = null; };
    $("#dvtp", d).onclick = () => printHtml(`<div class="receipt th"><div style="text-align:center"><b>${esc(S.cfg.name)}</b><br>Ghostdesk · ${L("სატესტო ჩეკი", "Test receipt", "Ticket de test")}<br>${new Date().toLocaleString(L("ka-GE", "en-GB", "fr-FR"))}</div><hr><div class="l"><span>1 × Test</span><span>${money(1)}</span></div><hr><div style="text-align:center">${DEV.paper === "a4" ? "A4" : DEV.paper + " mm"} · OK</div></div>`);
  });
}
function printHtml(html) { const pa = $("#printArea"); pa.innerHTML = html; pa.hidden = false; print(); pa.hidden = true; }
const DEVI = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>`;


/* ============ Spatial UI: light follows the pointer, surfaces tilt gently, the room shifts with you ============ */
(() => {
  if (!matchMedia("(pointer:fine)").matches) return;
  const calm = () => document.body.classList.contains("lite") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ev = null, raf = 0, last = null;
  const reset = el => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); };
  document.addEventListener("pointermove", e => { ev = e; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; if (calm()) return;
    const de = document.documentElement; de.style.setProperty("--px", (ev.clientX / innerWidth - .5).toFixed(3)); de.style.setProperty("--py", (ev.clientY / innerHeight - .5).toFixed(3));
    const el = ev.target && ev.target.closest ? ev.target.closest(".tile,.card") : null;
    if (last && last !== el && last.isConnected) reset(last); last = el; if (!el) return;
    const r = el.getBoundingClientRect(), fx = (ev.clientX - r.left) / r.width, fy = (ev.clientY - r.top) / r.height;
    el.style.setProperty("--mx", (ev.clientX - r.left).toFixed(0) + "px"); el.style.setProperty("--my", (ev.clientY - r.top).toFixed(0) + "px");
    if (el.matches(".tile,.kpi")) { const k = el.matches(".tile") ? 7 : 3.5; el.style.setProperty("--ry", ((fx - .5) * k).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - fy) * k).toFixed(2) + "deg"); }
  }); }, { passive: true });
  document.addEventListener("pointerleave", () => { if (last && last.isConnected) reset(last); last = null; });
})();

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
    return `<article class="kcard ${age >= 15 ? "late" : age >= 8 ? "warm" : ""}" data-id="${esc(o.id)}"><div class="kh"><b class="num">#${esc(o.id)}</b><span class="tag ${o.type === "here" ? "vio" : o.type === "away" ? "info" : "warn"}">${o.dl ? t("ch_" + o.dl.ch) : t("t_" + o.type)}${o.table ? ` · ${esc(o.table)}` : ""}</span><span class="age num">${age}′</span></div>
      <ul>${o.lines.map(([id, q]) => { const it = ITEM(id), subs = it ? it.recipe.filter(l => l.item).map(l => nm(ITEM(l.item))) : []; return `<li><b class="num">${q}×</b><span>${esc(nm(it))}${subs.length ? `<small>${subs.map(esc).join(" + ")}</small>` : ""}</span></li>`; }).join("")}</ul>
      ${o.note ? `<p class="knote">${esc(o.note)}</p>` : ""}${o.pending ? `<span class="tag warn">${t("off_tag")}</span>` : `<button class="btn ${o.st === "ready" ? "g" : ""}" data-next="${nx[0]}">${t(nx[1])} →</button>`}</article>`; };
  $("#view").innerHTML = `<div class="kds">${["new", "prep", "ready"].map(c => { const list = open.filter(o => o.st === c).sort((x, y) => x.t - y.t);
    return `<section class="kcol k-${c}"><header><i></i><b>${t("st_" + c)}</b><span class="num">${list.length}</span></header><div class="klist">${list.map(card).join("") || `<p class="empty">—</p>`}</div></section>`; }).join("")}</div>${open.length ? "" : `<p class="note" style="text-align:center;margin-top:14px">${t("knone")}</p>`}`;
  $("#ksnd").onchange = e => { kSound = e.target.checked; localStorage.setItem(KEY + "-ksound", kSound ? "1" : "0"); if (kSound) beep(); };
  $(".kds").onclick = e => { const b = e.target.closest("[data-next]"); if (!b) return; const o = S.orders.find(x => String(x.id) === b.closest(".kcard").dataset.id); if (o) setStatus(o, b.dataset.next); };
  clearInterval(kTimer); kTimer = setInterval(() => { if (page !== "kds") return clearInterval(kTimer); if (!$("#dlg").open && !$("#drawer").classList.contains("open")) rerender(); }, 30000);
};
function setStatus(o, st) { run(() => { o.st = st; }, "POST", "/orders/status/" + o.id, { st }).then(() => { if (page === "kds") rerender(); }, () => {}); }
function saveCust(dl) { const d = dl.phone.replace(/\D/g, ""), ex = custBy(dl.phone), c = ex || { id: "c" + d.slice(-12), n: 0 }; Object.assign(c, { name: dl.name, phone: dl.phone, addr: dl.addr, zone: dl.zone, note: c.note || "", n: (c.n || 0) + 1, last: Date.now() }); if (!ex) (S.custs ||= []).push(c); }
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

/* ---- Delivery / Livraison ---- */
Object.assign(T.en, { dlv: "Delivery", sub_dlv: "Dispatch board, couriers, zones and delivery platforms", phone: "Phone", address: "Address", zone: "Zone", zones: "Zones", couriers: "Couriers", customers: "Customers", channels: "Platforms",
  ch_direct: "Phone / direct", ch_web: "Website", ch_ubereats: "Uber Eats", ch_deliveroo: "Deliveroo", ch_wolt: "Wolt", ch_glovo: "Glovo", ch_bolt: "Bolt Food", cod: "Pay on delivery", cod_collect: "To collect", dl_fee: "Delivery fee", dl_min: "Minimum order for this zone", dl_need: "Add the customer's phone and address",
  dl_ref: "Platform order number", dl_plat_note: "The platform's courier picks it up; the commission is set in Delivery → Platforms.", dl_known: "Returning customer", dl_coms: "Delivery platform commissions",
  ds_wait: "Ready to dispatch", ds_out: "On the way", ds_done: "Delivered", d_send: "Send out", d_done: "Delivered", d_hand: "Handed to platform", courier: "Courier", nocourier: "Choose a courier", eta: "ETA", min_order: "Min. order", mins: "min",
  d_today: "Deliveries today", d_out: "Out now", d_avg: "Avg delivery time", d_fees: "Delivery fees", d_kitchen: "Kitchen", newzone: "+ Zone", newcourier: "+ Courier", maps: "Map", call: "Call", d_30: "Last 30 days", d_share: "Share of sales", d_net: "After commission",
  cust_note: "Saved automatically from delivery orders. Delete a customer on request (GDPR).", com_pct: "Commission %", gdpr_del: "Delete", ordersn: "Orders", lastorder: "Last order", e_delivery: "Add the customer's phone and address", e_courier: "Unknown courier" });
Object.assign(T.fr, { dlv: "Livraison", sub_dlv: "Tableau de dispatch, livreurs, zones et plateformes", phone: "Téléphone", address: "Adresse", zone: "Zone", zones: "Zones", couriers: "Livreurs", customers: "Clients", channels: "Plateformes",
  ch_direct: "Téléphone / direct", ch_web: "Site web", ch_ubereats: "Uber Eats", ch_deliveroo: "Deliveroo", ch_wolt: "Wolt", ch_glovo: "Glovo", ch_bolt: "Bolt Food", cod: "Paiement à la livraison", cod_collect: "À encaisser", dl_fee: "Frais de livraison", dl_min: "Minimum de commande pour cette zone", dl_need: "Ajoutez le téléphone et l'adresse du client",
  dl_ref: "Numéro de commande plateforme", dl_plat_note: "Le livreur de la plateforme vient la chercher ; la commission se règle dans Livraison → Plateformes.", dl_known: "Client connu", dl_coms: "Commissions des plateformes de livraison",
  ds_wait: "À expédier", ds_out: "En route", ds_done: "Livré", d_send: "Expédier", d_done: "Livré", d_hand: "Remis à la plateforme", courier: "Livreur", nocourier: "Choisir un livreur", eta: "Délai", min_order: "Commande min.", mins: "min",
  d_today: "Livraisons du jour", d_out: "En route", d_avg: "Délai moyen", d_fees: "Frais de livraison", d_kitchen: "Cuisine", newzone: "+ Zone", newcourier: "+ Livreur", maps: "Carte", call: "Appeler", d_30: "30 derniers jours", d_share: "Part des ventes", d_net: "Après commission",
  cust_note: "Enregistrés automatiquement depuis les livraisons. Supprimez un client sur demande (RGPD).", com_pct: "Commission %", gdpr_del: "Supprimer", ordersn: "Commandes", lastorder: "Dernière commande", e_delivery: "Ajoutez le téléphone et l'adresse du client", e_courier: "Livreur inconnu" });
Object.assign(T.ka, { dlv: "მიტანა", sub_dlv: "დისპეჩერის დაფა, კურიერები, ზონები და პლატფორმები", phone: "ტელეფონი", address: "მისამართი", zone: "ზონა", zones: "ზონები", couriers: "კურიერები", customers: "კლიენტები", channels: "პლატფორმები",
  ch_direct: "ტელეფონი / პირდაპირ", ch_web: "ვებსაიტი", ch_ubereats: "Uber Eats", ch_deliveroo: "Deliveroo", ch_wolt: "Wolt", ch_glovo: "Glovo", ch_bolt: "Bolt Food", cod: "გადახდა მიტანისას", cod_collect: "ასაღები", dl_fee: "მიტანის საფასური", dl_min: "ამ ზონის მინიმალური შეკვეთა", dl_need: "ჩაწერე კლიენტის ტელეფონი და მისამართი",
  dl_ref: "პლატფორმის შეკვეთის ნომერი", dl_plat_note: "პლატფორმის კურიერი თვითონ წაიღებს; საკომისიო იწერება მიტანა → პლატფორმები.", dl_known: "ნაცნობი კლიენტი", dl_coms: "მიტანის პლატფორმების საკომისიო",
  ds_wait: "გასაგზავნი", ds_out: "გზაშია", ds_done: "მიტანილია", d_send: "გაგზავნა", d_done: "მიტანილია", d_hand: "გადაეცა პლატფორმას", courier: "კურიერი", nocourier: "აირჩიე კურიერი", eta: "დრო", min_order: "მინ. შეკვეთა", mins: "წთ",
  d_today: "დღის მიტანები", d_out: "გზაშია", d_avg: "საშუალო დრო", d_fees: "მიტანის საფასური", d_kitchen: "სამზარეულო", newzone: "+ ზონა", newcourier: "+ კურიერი", maps: "რუკა", call: "დარეკვა", d_30: "ბოლო 30 დღე", d_share: "გაყიდვების წილი", d_net: "საკომისიოს შემდეგ",
  cust_note: "ინახება ავტომატურად მიტანის შეკვეთებიდან. მოთხოვნისას კლიენტს წაშლი (GDPR).", com_pct: "საკომისიო %", gdpr_del: "წაშლა", ordersn: "შეკვეთები", lastorder: "ბოლო შეკვეთა", e_delivery: "ჩაწერე კლიენტის ტელეფონი და მისამართი", e_courier: "უცნობი კურიერი" });
let dlTab = "board";
function setDeliv(o, patch) {
  run(() => { const now = Date.now(); if (patch.cr !== undefined) o.dl.cr = patch.cr; if (patch.ds) { o.ds = patch.ds; if (patch.ds === "out") { o.dl.tout = now; o.st = "done"; } if (patch.ds === "done") { o.dl.tdone = now; o.st = "done"; } } },
    "POST", "/orders/deliv/" + o.id, patch).then(() => { if (page === "dlv") rerender(); }, () => {});
}
const crName = id => (S.couriers || []).find(c => c.id === id)?.name || "";
const mapsUrl = a => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(a);
VIEWS.dlv = function () {
  const tabs = ["board", "zones", "couriers", "custs", "chan"];
  $("#topR").innerHTML = `<div class="seg" id="dlt">${tabs.map(k => `<button data-k="${k}" class="${k === dlTab ? "on" : ""}">${t({ board: "dlv", zones: "zones", couriers: "couriers", custs: "customers", chan: "channels" }[k])}</button>`).join("")}</div>`;
  $("#dlt").onclick = e => { const b = e.target.closest("button"); if (!b) return; dlTab = b.dataset.k; rerender(); };
  const canEdit = role !== "cashier";
  if (dlTab === "board") {
    const [a] = range("today"), from = Math.min(+a, Date.now() - 12 * 3600e3), D = S.orders.filter(o => o.type === "deliv" && o.dl && !o.void && o.t >= from);
    const today = D.filter(o => o.t >= +a), done = today.filter(o => o.ds === "done" && o.dl.tdone), avg = done.length ? done.reduce((x, o) => x + (o.dl.tdone - o.t), 0) / done.length / 60000 : 0;
    const card = o => { const own = !PLATF.includes(o.dl.ch), age = Math.max(0, Math.floor((Date.now() - o.t) / 60000)), late = own && o.dl.eta && o.ds !== "done" && age > o.dl.eta;
      return `<article class="kcard dcard ${late ? "late" : ""}" data-id="${esc(o.id)}"><div class="kh"><b class="num">#${esc(o.id)}</b><span class="tag ${own ? "vio" : "info"}">${t("ch_" + o.dl.ch)}${o.dl.ref ? " · " + esc(o.dl.ref) : ""}</span><span class="age num">${o.ds === "done" && o.dl.tdone ? Math.round((o.dl.tdone - o.t) / 60000) + "′ ✓" : age + "′" + (own && o.dl.eta ? " / " + o.dl.eta + "′" : "")}</span></div>
        ${own ? `<div class="dwho"><b>${esc(o.dl.name || "—")}</b> ${o.dl.phone ? `<a class="lnk" href="tel:${esc(o.dl.phone.replace(/[^\d+]/g, ""))}">${esc(o.dl.phone)}</a>` : ""}<p>${esc(o.dl.addr)} · <a class="lnk" href="${mapsUrl(o.dl.addr)}" target="_blank" rel="noopener">${t("maps")}</a></p>${o.dl.note ? `<p class="knote">${esc(o.dl.note)}</p>` : ""}</div>` : ""}
        <p class="ditems">${o.lines.map(([id, q]) => `${q}× ${esc(nm(ITEM(id)))}`).join(", ")}</p>
        <div class="dfoot"><b class="num">${money(orderTotal(o))}</b>${o.dl.cod && o.ds !== "done" ? `<span class="tag warn">${t("cod_collect")} · ${t(o.pay)}</span>` : `<span class="tag ok">${t("paid")}</span>`}${o.ds === "wait" ? `<span class="tag ${o.st === "ready" ? "ok" : "mutet"}">${t("d_kitchen")}: ${t("st_" + o.st)}</span>` : ""}</div>
        ${o.ds !== "done" ? (own ? `<div class="dact"><select class="in" data-cr>${`<option value="">${t("nocourier")}</option>` + (S.couriers || []).filter(c => c.active).map(c => `<option value="${c.id}" ${c.id === o.dl.cr ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>${o.ds === "wait" ? `<button class="btn" data-ds="out">${t("d_send")} →</button>` : `<button class="btn" data-ds="done">${t("d_done")} ✓</button>`}</div>`
          : `<button class="btn" data-ds="done">${t("d_hand")} ✓</button>`) : (o.dl.cr ? `<small class="note">${t("courier")}: ${esc(crName(o.dl.cr))}</small>` : "")}</article>`; };
    const col = (k, list) => `<section class="kcol k-${k === "wait" ? "new" : k === "out" ? "prep" : "ready"}"><header><i></i><b>${t("ds_" + k)}</b><span class="num">${list.length}</span></header><div class="klist">${list.map(card).join("") || `<p class="empty">—</p>`}</div></section>`;
    $("#view").innerHTML = `<div class="grid g4">${kpi(t("d_today"), fmt(today.length))}${kpi(t("d_out"), fmt(D.filter(o => o.ds === "out").length))}${kpi(t("d_avg"), avg ? fmt(avg) + " " + t("mins") : "–")}${kpi(t("d_fees"), money(today.reduce((x, o) => x + o.dl.fee, 0)))}</div>
      <div class="kds mt">${col("wait", D.filter(o => o.ds === "wait").sort((x, y) => x.t - y.t))}${col("out", D.filter(o => o.ds === "out").sort((x, y) => x.dl.tout - y.dl.tout))}${col("done", today.filter(o => o.ds === "done").sort((x, y) => y.dl.tdone - x.dl.tdone).slice(0, 12))}</div>`;
    $(".kds").onchange = e => { const sel = e.target.closest("[data-cr]"); if (!sel) return; const o = S.orders.find(x => String(x.id) === sel.closest(".dcard").dataset.id); if (o) setDeliv(o, { cr: sel.value }); };
    $(".kds").onclick = e => { const b = e.target.closest("[data-ds]"); if (!b) return; const o = S.orders.find(x => String(x.id) === b.closest(".dcard").dataset.id); if (!o) return;
      if (o.pending) return toast(t("needs_net"), "var(--amber)");
      if (b.dataset.ds === "out" && !PLATF.includes(o.dl.ch) && !o.dl.cr && (S.couriers || []).some(c => c.active)) return toast(t("nocourier"), "var(--amber)");
      setDeliv(o, { ds: b.dataset.ds }); };
    clearInterval(kTimer); kTimer = setInterval(() => { if (page !== "dlv" || dlTab !== "board") return clearInterval(kTimer); if (!$("#dlg").open && !$("#drawer").classList.contains("open") && document.activeElement?.tagName !== "SELECT") rerender(); }, 30000);
    return;
  }
  if (dlTab === "zones") {
    $("#view").innerHTML = `<div class="card" style="max-width:820px"><div class="ch"><h3>${t("zones")}</h3>${canEdit ? `<button class="r btn sm" id="nz">${t("newzone")}</button>` : ""}</div><div class="scroll"><table class="tbl"><thead><tr><th>${t("zone")}</th><th class="n">${t("dl_fee")}</th><th class="n">${t("min_order")}</th><th class="n">${t("eta")}</th><th>${t("status")}</th></tr></thead><tbody>
      ${(S.zones || []).map(z => `<tr class="${canEdit ? "click" : ""}" data-id="${esc(z.id)}"><td><b>${esc(z.name)}</b></td><td class="n num">${money(z.fee)}</td><td class="n num">${money(z.min)}</td><td class="n num">${z.eta} ${t("mins")}</td><td><span class="tag ${z.active ? "ok" : "mutet"}">${z.active ? t("active") : t("inactive")}</span></td></tr>`).join("") || `<tr><td colspan="5" class="empty">—</td></tr>`}</tbody></table></div></div>`;
    const edit = z => dlg(`<h3>${z ? esc(z.name) : t("newzone").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("name")}<input class="in" id="zn" maxlength="60" value="${esc(z?.name || "")}"></label>
      <div class="fr"><label class="f">${t("dl_fee")}<input class="in num" id="zf" type="number" min="0" step="0.5" value="${z?.fee ?? 3}"></label><label class="f">${t("min_order")}<input class="in num" id="zm" type="number" min="0" step="1" value="${z?.min ?? 15}"></label><label class="f">${t("eta")} (${t("mins")})<input class="in num" id="ze" type="number" min="5" max="240" value="${z?.eta ?? 30}"></label></div>
      <label class="chk"><input type="checkbox" id="za" ${!z || z.active ? "checked" : ""}> ${t("active")}</label></div><div class="row">${z ? `<button class="btn red" id="zd" style="margin-right:auto">${t("del")}</button>` : ""}<button class="btn g" id="zx">${t("cancel")}</button><button class="btn" id="zok">${t("save")}</button></div>`, d => {
      $("#zx", d).onclick = () => d.close();
      $("#zok", d).onclick = () => { const j = { id: z?.id || uid("z"), name: $("#zn", d).value.trim(), fee: +$("#zf", d).value || 0, min: +$("#zm", d).value || 0, eta: +$("#ze", d).value || 30, active: $("#za", d).checked }; if (!j.name) return toast(t("required"), "var(--red)");
        run(() => { const i = (S.zones ||= []).findIndex(x => x.id === j.id); i >= 0 ? S.zones[i] = j : S.zones.push(j); }, "PUT", "/ent/zone/" + j.id, { json: j }).then(() => { d.close(); toast(t("saved")); rerender(); }, () => {}); };
      if (z) $("#zd", d).onclick = () => { if (!confirm(t("sure"))) return; run(() => { S.zones = S.zones.filter(x => x.id !== z.id); }, "DELETE", "/ent/zone/" + z.id).then(() => { d.close(); rerender(); }, () => {}); };
    });
    if (canEdit) { $("#nz").onclick = () => edit(null); $("#view tbody").onclick = e => { const r = e.target.closest("tr[data-id]"); if (r) edit(S.zones.find(x => x.id === r.dataset.id)); }; }
    return;
  }
  if (dlTab === "couriers") {
    const d30 = Date.now() - 30 * DAYMS, D = S.orders.filter(o => o.dl && !o.void && o.t >= d30 && o.dl.cr);
    $("#view").innerHTML = `<div class="card" style="max-width:900px"><div class="ch"><h3>${t("couriers")}</h3>${canEdit ? `<button class="r btn sm" id="nc">${t("newcourier")}</button>` : ""}</div><div class="scroll"><table class="tbl"><thead><tr><th>${t("name")}</th><th>${t("phone")}</th><th class="n">${t("dlv")} · ${t("d_30")}</th><th class="n">${t("d_avg")}</th><th class="n">${t("cod_collect")}</th><th>${t("status")}</th></tr></thead><tbody>
      ${(S.couriers || []).map(c => { const mine = D.filter(o => o.dl.cr === c.id), dn = mine.filter(o => o.dl.tdone), av = dn.length ? dn.reduce((x, o) => x + (o.dl.tdone - o.t), 0) / dn.length / 60000 : 0, cod = S.orders.filter(o => o.dl?.cr === c.id && o.dl.cod && o.ds === "out" && !o.void).reduce((x, o) => x + orderTotal(o), 0);
        return `<tr class="${canEdit ? "click" : ""}" data-id="${esc(c.id)}"><td><b>${esc(c.name)}</b></td><td>${c.phone ? `<a class="lnk" href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}">${esc(c.phone)}</a>` : "–"}</td><td class="n num">${fmt(mine.length)}</td><td class="n num">${av ? fmt(av) + " " + t("mins") : "–"}</td><td class="n num">${cod ? money(cod) : "–"}</td><td><span class="tag ${c.active ? "ok" : "mutet"}">${c.active ? t("active") : t("inactive")}</span></td></tr>`; }).join("") || `<tr><td colspan="6" class="empty">—</td></tr>`}</tbody></table></div></div>`;
    const edit = c => dlg(`<h3>${c ? esc(c.name) : t("newcourier").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("name")}<input class="in" id="cn2" maxlength="60" value="${esc(c?.name || "")}"></label><label class="f">${t("phone")}<input class="in" id="cp2" type="tel" value="${esc(c?.phone || "")}"></label><label class="chk"><input type="checkbox" id="ca2" ${!c || c.active ? "checked" : ""}> ${t("active")}</label></div>
      <div class="row">${c ? `<button class="btn red" id="cd2" style="margin-right:auto">${t("del")}</button>` : ""}<button class="btn g" id="cx2">${t("cancel")}</button><button class="btn" id="cok2">${t("save")}</button></div>`, d => {
      $("#cx2", d).onclick = () => d.close();
      $("#cok2", d).onclick = () => { const j = { id: c?.id || uid("k"), name: $("#cn2", d).value.trim(), phone: PH($("#cp2", d).value), active: $("#ca2", d).checked }; if (!j.name) return toast(t("required"), "var(--red)");
        run(() => { const i = (S.couriers ||= []).findIndex(x => x.id === j.id); i >= 0 ? S.couriers[i] = j : S.couriers.push(j); }, "PUT", "/ent/courier/" + j.id, { json: j }).then(() => { d.close(); toast(t("saved")); rerender(); }, () => {}); };
      if (c) $("#cd2", d).onclick = () => { if (!confirm(t("sure"))) return; run(() => { S.couriers = S.couriers.filter(x => x.id !== c.id); }, "DELETE", "/ent/courier/" + c.id).then(() => { d.close(); rerender(); }, () => {}); };
    });
    if (canEdit) { $("#nc").onclick = () => edit(null); $("#view tbody").onclick = e => { const r = e.target.closest("tr[data-id]"); if (r) edit(S.couriers.find(x => x.id === r.dataset.id)); }; }
    return;
  }
  if (dlTab === "custs") {
    $("#view").innerHTML = `<div class="card"><div class="ch"><label class="search">${SI}<input id="cq" placeholder="${t("search")}"></label><span class="r note">${t("cust_note")}</span></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("name")}</th><th>${t("phone")}</th><th>${t("address")}</th><th>${t("zone")}</th><th class="n">${t("ordersn")}</th><th>${t("lastorder")}</th><th></th></tr></thead><tbody id="cut"></tbody></table></div></div>`;
    const draw = q => { $("#cut").innerHTML = (S.custs || []).filter(c => !q || (c.name + c.phone + c.addr).toLowerCase().includes(q)).sort((x, y) => y.last - x.last).map(c => `<tr data-id="${esc(c.id)}"><td><b>${esc(c.name || "—")}</b></td><td><a class="lnk" href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}">${esc(c.phone)}</a></td><td style="white-space:normal">${esc(c.addr)} · <a class="lnk" href="${mapsUrl(c.addr)}" target="_blank" rel="noopener">${t("maps")}</a></td><td>${esc((S.zones || []).find(z => z.id === c.zone)?.name || "–")}</td><td class="n num">${fmt(c.n)}</td><td style="color:var(--mute)">${c.last ? new Date(c.last).toLocaleDateString(loc()) : "–"}</td><td>${canEdit ? `<button class="btn sm red" data-del>${t("gdpr_del")}</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="empty">—</td></tr>`; };
    draw(""); $("#cq").oninput = e => draw(e.target.value.toLowerCase());
    $("#cut").onclick = e => { const b = e.target.closest("[data-del]"); if (!b || !confirm(t("sure"))) return; const id = b.closest("tr").dataset.id; run(() => { S.custs = S.custs.filter(x => x.id !== id); }, "DELETE", "/ent/cust/" + id).then(() => draw($("#cq").value.toLowerCase()), () => {}); };
    return;
  }
  // channels: commissions + 30-day performance
  const s30 = S.orders.filter(o => !o.void && o.t >= Date.now() - 30 * DAYMS), all = s30.reduce((x, o) => x + orderTotal(o), 0), byCh = {};
  for (const o of s30) { const k = o.dl ? o.dl.ch : "_in", b = byCh[k] ||= { n: 0, rev: 0, com: 0 }; const tt = orderTotal(o); b.n++; b.rev += tt; b.com += o.dl ? tt * o.dl.com / 100 : 0; }
  $("#view").innerHTML = `<div class="grid g12"><div class="card"><h3 style="margin-bottom:10px">${t("com_pct")}</h3><div style="display:flex;flex-direction:column;gap:8px">${PLATF.map(k => `<label class="f" style="flex-direction:row;align-items:center;justify-content:space-between"><span>${t("ch_" + k)}</span><input class="in num" data-ch="${k}" type="number" min="0" max="60" step="0.5" style="width:90px" value="${S.cfg.com?.[k] ?? 0}" ${role === "owner" ? "" : "disabled"}></label>`).join("")}</div>${role === "owner" ? `<button class="btn" id="csv2" style="margin-top:12px">${t("save")}</button>` : ""}</div>
    <div class="card"><div class="ch"><h3>${t("channels")} · ${t("d_30")}</h3></div><div class="scroll"><table class="tbl"><thead><tr><th></th><th class="n">${t("orders")}</th><th class="n">${t("revenue")}</th><th class="n">${t("d_share")}</th><th class="n">${t("dl_coms")}</th><th class="n">${t("d_net")}</th></tr></thead><tbody>
    ${Object.entries(byCh).sort((a, b) => b[1].rev - a[1].rev).map(([k, b]) => `<tr><td><b>${k === "_in" ? t("t_here") + " / " + t("t_away") : t("ch_" + k)}</b></td><td class="n num">${fmt(b.n)}</td><td class="n num">${money(b.rev, 0)}</td><td class="n num">${pct(b.rev / (all || 1), 0)}</td><td class="n num">${b.com ? "−" + money(b.com, 0) : "–"}</td><td class="n num">${money(b.rev - b.com, 0)}</td></tr>`).join("")}</tbody></table></div></div></div>`;
  if ($("#csv2")) $("#csv2").onclick = () => { const com = Object.fromEntries($$("[data-ch]").map(i => [i.dataset.ch, Math.min(60, Math.max(0, +i.value || 0))])), cfg = { ...S.cfg, com, lang: LANG };
    run(() => { S.cfg.com = com; }, "PUT", "/cfg", { cfg }).then(() => { toast(t("saved")); rerender(); }, () => {}); };
};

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
    <div class="fr"><label class="f">${L("შტრიხკოდი", "Barcode", "Code-barres")}<input class="in" id="fbc" value="${esc(it.bc || "")}" maxlength="32" autocomplete="off" placeholder="${L("დაასკანერე ან ჩაწერე", "Scan or type", "Scannez ou saisissez")}"></label><label style="display:flex;gap:8px;align-items:center;font-size:13px;align-self:end;padding-bottom:12px"><input type="checkbox" id="fact" ${it.active ? "checked" : ""}> ${t("active")}</label></div>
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
      const bc = $("#fbc", d).value.trim(); if (bc && !BC(bc)) return toast(L("შტრიხკოდი: 4–32 ასო ან ციფრი", "Barcode: 4–32 letters or digits", "Code-barres : 4 à 32 lettres ou chiffres"), "var(--red)");
      if (bc && S.items.some(x => x.id !== it.id && x.bc === bc)) return toast(L("ეს შტრიხკოდი უკვე სხვა პროდუქტს აქვს", "This barcode is already used by another item", "Ce code-barres est déjà utilisé"), "var(--red)");
      it.bc = bc; it.cat = $("#fcat", d).value; it.active = $("#fact", d).checked; it.price = +$("#fprice", d).value || 0; it.pack = +$("#fpack", d).value || 0;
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
    ${Object.entries(opexRows).map(([c, v]) => row("− " + t(c), -v, "ind", v / nr)).join("")}${s.coms ? row("− " + t("dl_coms"), -s.coms, "ind", s.coms / nr) : ""}${row(t("opex"), -(s.opex + s.coms), "s", (s.opex + s.coms) / nr)}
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
  settingsExtras();
  const logs = (S.logs || []).slice().sort((x, y) => y.t - x.t).slice(0, 60);
  $("#view").insertAdjacentHTML("beforeend", `<div class="card mt"><div class="ch"><div><h3>${t("activity")}</h3><p class="sub">${t("activity_s")}</p></div></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("time")}</th><th>${t("name")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>
    ${logs.map(l => `<tr><td class="num" style="color:var(--mute)">${new Date(l.t).toLocaleString(loc(), { dateStyle: "short", timeStyle: "short" })}</td><td>${esc(l.by)} <small style="color:var(--mute)">${l.role ? t(l.role) : ""}</small></td><td><span class="tag ${l.act === "void" || l.act === "delete" || l.act === "user_del" ? "bad" : l.act === "price" ? "warn" : "vio"}">${esc(T[LANG]["act_" + l.act] || T.en["act_" + l.act] || l.act)}</span></td><td style="white-space:normal">${esc(l.d)}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div></div>`);
  $("#csave").onclick = () => { LANG = $("#clang").value; const cfg = { name: $("#cn").value.trim() || "Ghostdesk", cur: $("#ccur").value, vat: Math.max(0, +$("#cvat").value || 0), target: +$("#ctg").value || 30, lang: LANG, digest: !!S.cfg.digest, com: S.cfg.com }; localStorage.setItem(KEY + "-lang", LANG);
    run(() => { Object.assign(S.cfg, cfg); addLog("settings", `${cfg.name} · ${cfg.cur} · ${cfg.vat}% · ${cfg.target}%`); }, "PUT", "/cfg", { cfg }).then(() => { toast(t("saved")); go("settings"); }, () => {}); };
  $("#dexp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `ghostdesk-backup-${ds(new Date())}.json`; a.click(); };
  $("#dimp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(txt => { try { const d = cleanState(JSON.parse(txt)); if (!d.items.length && !d.ings.length) throw 0; if (CLOUD) { toast(t("importing"), "var(--vio)"); uploadState(d).then(enterCloud).then(() => toast(t("saved")), x => toast(errMsg(x), "var(--red)")); } else { S = d; save(); toast(t("saved")); go("dash"); } } catch (_) { toast("JSON", "var(--red)"); } }); };
  $("#ddemo").onclick = async () => { if (!confirm(t("confirm_empty"))) return; const cfg = { ...S.cfg }; demo(); S.cfg = { ...S.cfg, name: cfg.name, cur: cfg.cur, vat: cfg.vat };
    if (CLOUD) { toast(t("importing"), "var(--vio)"); try { S = trimDemo(S); await uploadState(S); await enterCloud(); } catch (x) { toast(errMsg(x), "var(--red)"); } } else { save(); go(ROLE[role][0]); } };
  $("#dempty").onclick = async () => { if (!confirm(t("confirm_empty"))) return; const empty = { v: 1, cfg: { ...S.cfg }, cats: S.cats, ings: [], items: [], orders: [], purchases: [], wastes: [], expenses: [], counter: 1001 };
    if (CLOUD) { try { await uploadState(empty); await enterCloud(); go("stock"); } catch (x) { toast(errMsg(x), "var(--red)"); } } else { S = empty; save(); go("stock"); } };
};

/* ============ Platform (super admin) ============ */
let ANNS = [], AD = null, adLoading = null;
Object.assign(T.en, { g_plat: "Platform", g_people: "People", g_biz: "Business", super: "Platform", a_over: "Reports", a_tasks: "Tasks", a_users: "All accounts", a_roles: "Roles & access", a_clients: "Clients", a_support: "Support", a_ann: "Announcements", a_mod: "Moderation", a_fin: "Finance", a_bill: "Billing", a_log: "Activity log", a_int: "Integrations", a_sys: "System",
  sa_over: "Every restaurant on Ghostdesk at a glance", sa_tasks: "The studio's to-do list", sa_users: "Every account on the platform", sa_roles: "Who can do what", sa_clients: "Restaurants, plans and activity", sa_support: "Questions from restaurants", sa_ann: "Messages shown inside every restaurant's Ghostdesk", sa_mod: "Accounts that need a look", sa_fin: "Sales across the platform and studio income", sa_bill: "Plans, due dates and payments", sa_log: "Every super-admin action", sa_int: "Connected services and what's ready to connect", sa_sys: "Database, health and limits",
  restaurants: "Restaurants", users_n: "Accounts", gmv: "Sales on Ghostdesk", mrr: "Monthly recurring income", arr: "Yearly run rate", signups: "New restaurants", lastact: "Last sale", created: "Created", plan: "Plan", p_trial: "Trial", p_starter: "Starter", p_pro: "Pro", p_custom: "Custom",
  s_trial: "Trial", s_active: "Active", s_overdue: "Overdue", s_suspended: "Suspended", due: "Next payment", markpaid: "Mark paid", suspend: "Suspend", reactivate: "Reactivate", exportdata: "Export data", owner_c: "Owner", sessions: "Sessions", forcelogout: "Sign out", never: "never",
  f_new: "New sign-up · review the setup", f_refunds: "High refund rate", f_idle: "No sales for 7+ days", f_overdue: "Payment overdue", f_susp: "Suspended", open_c: "Open", t_open: "Open", t_answered: "Answered", t_closed: "Closed", reply: "Reply", send: "Send", subject: "Subject", message: "Message",
  newtask: "New task", newann: "New announcement", ann_title: "Title", ann_body: "Text", level: "Style", l_info: "Info", l_warn: "Warning", l_ok: "Good news", shown: "Shown", hidden_: "Hidden", supers: "Super admins", supers_note: "Super admins are set on the server (SUPERADMINS secret). Nobody can grant this role from inside the app.",
  perm: "Permission", pm_sell: "Sell at the till", pm_kds: "Kitchen screen", pm_refund: "Refunds", pm_menu: "Menu, recipes, prices", pm_stock: "Stock, purchases, waste", pm_fin: "Expenses and profit & loss", pm_team: "Team and settings", pm_plat: "All restaurants, billing, support", pm_disc: "Discount up to",
  connected: "Connected", ready: "Ready to connect", off_: "Off", healthcheck: "Run health check", rows: "Rows", table_: "Table", limits: "Free plan limits: 100,000 database writes and 5 million reads a day; Resend sends 100 emails a day.",
  i_workers: "Cloudflare Workers", i_workers_d: "API on Cloudflare's edge network", i_d1: "D1 database", i_d1_d: "SQLite in Western Europe, 7-day point-in-time restore", i_resend: "Resend email", i_resend_d: "One-time codes and daily summaries from studio@midnightghost.shop", i_cfmail: "Cloudflare Email", i_cfmail_d: "Fallback sender for verified addresses",
  i_logs: "Workers logs", i_logs_d: "Server and app errors, searchable in Cloudflare", i_cron: "Daily summary", i_cron_d: "07:00 Paris · owners who opt in + this platform report", i_hooks: "Webhooks", i_hooks_d: "Slack, Discord, Zapier, Make or any https URL, per restaurant", i_health: "Uptime check", i_health_d: "GET /health for UptimeRobot, Better Stack or similar",
  i_vercel: "Vercel hosting", i_vercel_d: "midnightghost.shop, strict security headers", i_gh: "GitHub", i_gh_d: "Code: midnightghostrides/ghostdesk", i_stripe: "Stripe billing", i_stripe_d: "Card payments for plans; needs the studio's Stripe account", i_tg: "Telegram alerts", i_tg_d: "Order and stock alerts to a chat; needs a bot token",
  edit: "Edit", integrations: "Integrations", hooks_note: "Send events to Slack, Discord, Zapier, Make or any https address. Slack and Discord get a readable message; other addresses get signed JSON.", newhook: "+ Webhook", hook_url: "Address (https)", hook_name: "Name", events: "Events",
  ev_order: "New order", ev_refund: "Refund", ev_low_stock: "Low stock", ev_support: "Support reply", test: "Test", sent_ok: "Delivered", sent_bad: "Not delivered", digest: "Daily email summary", digest_d: "Every morning: yesterday's revenue, orders, food cost, refunds and low stock, to the owner's email.",
  support: "Support", support_d: "Ask the Ghostdesk team anything. We answer here and by email.", newticket: "+ New question", noticket: "No questions yet.", suspended_msg: "This restaurant's account is paused. Contact Midnight Ghost Studio.", e_suspended: "This restaurant's account is paused. Contact Midnight Ghost Studio.", e_url: "Use an https:// address" });
Object.assign(T.fr, { g_plat: "Plateforme", g_people: "Personnes", g_biz: "Business", super: "Plateforme", a_over: "Rapports", a_tasks: "Tâches", a_users: "Tous les comptes", a_roles: "Rôles et accès", a_clients: "Clients", a_support: "Support", a_ann: "Annonces", a_mod: "Modération", a_fin: "Finances", a_bill: "Facturation", a_log: "Journal d'activité", a_int: "Intégrations", a_sys: "Système",
  sa_over: "Tous les restaurants Ghostdesk en un coup d'œil", sa_tasks: "La liste de tâches du studio", sa_users: "Tous les comptes de la plateforme", sa_roles: "Qui peut faire quoi", sa_clients: "Restaurants, formules et activité", sa_support: "Questions des restaurants", sa_ann: "Messages affichés dans le Ghostdesk de chaque restaurant", sa_mod: "Comptes à vérifier", sa_fin: "Ventes de la plateforme et revenus du studio", sa_bill: "Formules, échéances et paiements", sa_log: "Chaque action super-admin", sa_int: "Services connectés et prêts à connecter", sa_sys: "Base de données, santé et limites",
  restaurants: "Restaurants", users_n: "Comptes", gmv: "Ventes sur Ghostdesk", mrr: "Revenu mensuel récurrent", arr: "Projection annuelle", signups: "Nouveaux restaurants", lastact: "Dernière vente", created: "Créé", plan: "Formule", p_trial: "Essai", p_starter: "Starter", p_pro: "Pro", p_custom: "Sur mesure",
  s_trial: "Essai", s_active: "Actif", s_overdue: "En retard", s_suspended: "Suspendu", due: "Prochain paiement", markpaid: "Marquer payé", suspend: "Suspendre", reactivate: "Réactiver", exportdata: "Exporter les données", owner_c: "Gérant", sessions: "Sessions", forcelogout: "Déconnecter", never: "jamais",
  f_new: "Nouvelle inscription · vérifier la configuration", f_refunds: "Taux de remboursement élevé", f_idle: "Aucune vente depuis 7 jours", f_overdue: "Paiement en retard", f_susp: "Suspendu", open_c: "Ouvrir", t_open: "Ouvert", t_answered: "Répondu", t_closed: "Fermé", reply: "Répondre", send: "Envoyer", subject: "Sujet", message: "Message",
  newtask: "Nouvelle tâche", newann: "Nouvelle annonce", ann_title: "Titre", ann_body: "Texte", level: "Style", l_info: "Info", l_warn: "Avertissement", l_ok: "Bonne nouvelle", shown: "Affichée", hidden_: "Masquée", supers: "Super-admins", supers_note: "Les super-admins sont définis sur le serveur (secret SUPERADMINS). Personne ne peut attribuer ce rôle depuis l'application.",
  perm: "Droit", pm_sell: "Vendre à la caisse", pm_kds: "Écran cuisine", pm_refund: "Remboursements", pm_menu: "Menu, recettes, prix", pm_stock: "Stock, achats, pertes", pm_fin: "Charges et résultat", pm_team: "Équipe et paramètres", pm_plat: "Tous les restaurants, facturation, support", pm_disc: "Remise jusqu'à",
  connected: "Connecté", ready: "Prêt à connecter", off_: "Désactivé", healthcheck: "Tester la santé", rows: "Lignes", table_: "Table", limits: "Limites gratuites : 100 000 écritures et 5 millions de lectures par jour ; Resend envoie 100 e-mails par jour.",
  i_workers: "Cloudflare Workers", i_workers_d: "API sur le réseau mondial de Cloudflare", i_d1: "Base D1", i_d1_d: "SQLite en Europe de l'Ouest, restauration à la minute sur 7 jours", i_resend: "E-mail Resend", i_resend_d: "Codes de connexion et résumés quotidiens depuis studio@midnightghost.shop", i_cfmail: "Cloudflare Email", i_cfmail_d: "Expéditeur de secours pour adresses vérifiées",
  i_logs: "Journaux Workers", i_logs_d: "Erreurs serveur et application, consultables dans Cloudflare", i_cron: "Résumé quotidien", i_cron_d: "7 h (Paris) · gérants inscrits + ce rapport plateforme", i_hooks: "Webhooks", i_hooks_d: "Slack, Discord, Zapier, Make ou toute URL https, par restaurant", i_health: "Surveillance", i_health_d: "GET /health pour UptimeRobot, Better Stack, etc.",
  i_vercel: "Hébergement Vercel", i_vercel_d: "midnightghost.shop, en-têtes de sécurité stricts", i_gh: "GitHub", i_gh_d: "Code : midnightghostrides/ghostdesk", i_stripe: "Facturation Stripe", i_stripe_d: "Paiement des formules par carte ; nécessite le compte Stripe du studio", i_tg: "Alertes Telegram", i_tg_d: "Alertes commandes et stock dans un chat ; nécessite un bot",
  edit: "Modifier", integrations: "Intégrations", hooks_note: "Envoyez les événements vers Slack, Discord, Zapier, Make ou toute adresse https. Slack et Discord reçoivent un message lisible ; les autres adresses un JSON signé.", newhook: "+ Webhook", hook_url: "Adresse (https)", hook_name: "Nom", events: "Événements",
  ev_order: "Nouvelle commande", ev_refund: "Remboursement", ev_low_stock: "Stock bas", ev_support: "Réponse du support", test: "Tester", sent_ok: "Livré", sent_bad: "Non livré", digest: "Résumé quotidien par e-mail", digest_d: "Chaque matin : chiffre d'affaires, commandes, coût matière, remboursements et stock bas de la veille, sur l'e-mail du gérant.",
  support: "Support", support_d: "Posez vos questions à l'équipe Ghostdesk. Nous répondons ici et par e-mail.", newticket: "+ Nouvelle question", noticket: "Aucune question pour l'instant.", suspended_msg: "Le compte de ce restaurant est en pause. Contactez Midnight Ghost Studio.", e_suspended: "Le compte de ce restaurant est en pause. Contactez Midnight Ghost Studio.", e_url: "Utilisez une adresse https://" });
Object.assign(T.ka, { g_plat: "პლატფორმა", g_people: "ხალხი", g_biz: "ბიზნესი", super: "პლატფორმა", a_over: "ანგარიშები", a_tasks: "დავალებები", a_users: "ყველა ანგარიში", a_roles: "როლები და წვდომა", a_clients: "კლიენტები", a_support: "მხარდაჭერა", a_ann: "განცხადებები", a_mod: "მოდერაცია", a_fin: "ფინანსები", a_bill: "გადასახადები", a_log: "ქმედებების ჟურნალი", a_int: "ინტეგრაციები", a_sys: "სისტემა",
  sa_over: "Ghostdesk-ის ყველა რესტორანი ერთ ეკრანზე", sa_tasks: "სტუდიის დავალებები", sa_users: "პლატფორმის ყველა ანგარიში", sa_roles: "ვის რისი უფლება აქვს", sa_clients: "რესტორნები, გეგმები და აქტივობა", sa_support: "რესტორნების კითხვები", sa_ann: "შეტყობინებები ყველა რესტორნის Ghostdesk-ში", sa_mod: "ანგარიშები, რომლებსაც ყურადღება სჭირდება", sa_fin: "პლატფორმის გაყიდვები და სტუდიის შემოსავალი", sa_bill: "გეგმები, ვადები და გადახდები", sa_log: "სუპერ-ადმინის ყველა ქმედება", sa_int: "დაკავშირებული და მზა სერვისები", sa_sys: "ბაზა, მდგომარეობა და ლიმიტები",
  restaurants: "რესტორნები", users_n: "ანგარიშები", gmv: "გაყიდვები Ghostdesk-ზე", mrr: "თვიური შემოსავალი", arr: "წლიური პროგნოზი", signups: "ახალი რესტორნები", lastact: "ბოლო გაყიდვა", created: "შეიქმნა", plan: "გეგმა", p_trial: "საცდელი", p_starter: "Starter", p_pro: "Pro", p_custom: "ინდივიდუალური",
  s_trial: "საცდელი", s_active: "აქტიური", s_overdue: "ვადაგადაცილებული", s_suspended: "შეჩერებული", due: "შემდეგი გადახდა", markpaid: "გადახდილია", suspend: "შეჩერება", reactivate: "აღდგენა", exportdata: "მონაცემების ექსპორტი", owner_c: "მფლობელი", sessions: "სესიები", forcelogout: "გამოგდება", never: "არასდროს",
  f_new: "ახალი რეგისტრაცია · გადაამოწმე", f_refunds: "ბევრი დაბრუნება", f_idle: "7+ დღე გაყიდვის გარეშე", f_overdue: "გადახდა დაგვიანებულია", f_susp: "შეჩერებული", open_c: "გახსნა", t_open: "ღია", t_answered: "პასუხგაცემული", t_closed: "დახურული", reply: "პასუხი", send: "გაგზავნა", subject: "თემა", message: "შეტყობინება",
  newtask: "ახალი დავალება", newann: "ახალი განცხადება", ann_title: "სათაური", ann_body: "ტექსტი", level: "სტილი", l_info: "ინფო", l_warn: "გაფრთხილება", l_ok: "კარგი ამბავი", shown: "ჩანს", hidden_: "დამალულია", supers: "სუპერ-ადმინები", supers_note: "სუპერ-ადმინები სერვერზე იწერება (SUPERADMINS). აპიდან ამ როლს ვერავინ მიანიჭებს.",
  perm: "უფლება", pm_sell: "სალაროში გაყიდვა", pm_kds: "სამზარეულოს ეკრანი", pm_refund: "დაბრუნება", pm_menu: "მენიუ, რეცეპტები, ფასები", pm_stock: "საწყობი, შესყიდვა, ჩამოწერა", pm_fin: "ხარჯები და მოგება-ზარალი", pm_team: "გუნდი და პარამეტრები", pm_plat: "ყველა რესტორანი, გადასახადები, მხარდაჭერა", pm_disc: "ფასდაკლება მაქს.",
  connected: "დაკავშირებულია", ready: "მზადაა დასაკავშირებლად", off_: "გამორთულია", healthcheck: "შემოწმება", rows: "ჩანაწერი", table_: "ცხრილი", limits: "უფასო ლიმიტები: დღეში 100 000 ჩაწერა და 5 მლნ წაკითხვა; Resend დღეში 100 წერილს აგზავნის.",
  i_workers: "Cloudflare Workers", i_workers_d: "API Cloudflare-ის გლობალურ ქსელზე", i_d1: "D1 ბაზა", i_d1_d: "SQLite დასავლეთ ევროპაში, 7-დღიანი აღდგენა", i_resend: "Resend ფოსტა", i_resend_d: "შესვლის კოდები და დღის შეჯამება studio@midnightghost.shop-დან", i_cfmail: "Cloudflare Email", i_cfmail_d: "სათადარიგო გამგზავნი დადასტურებულ მისამართებზე",
  i_logs: "Workers-ის ლოგები", i_logs_d: "სერვერისა და აპის შეცდომები Cloudflare-ში", i_cron: "დღის შეჯამება", i_cron_d: "07:00 პარიზით · მსურველ მფლობელებს + პლატფორმის ანგარიში", i_hooks: "Webhook-ები", i_hooks_d: "Slack, Discord, Zapier, Make ან ნებისმიერი https მისამართი", i_health: "მუშაობის შემოწმება", i_health_d: "GET /health — UptimeRobot, Better Stack და სხვ.",
  i_vercel: "Vercel ჰოსტინგი", i_vercel_d: "midnightghost.shop, მკაცრი დაცვის სათაურები", i_gh: "GitHub", i_gh_d: "კოდი: midnightghostrides/ghostdesk", i_stripe: "Stripe გადახდები", i_stripe_d: "გეგმების ბარათით გადახდა; სჭირდება სტუდიის Stripe ანგარიში", i_tg: "Telegram შეტყობინებები", i_tg_d: "შეკვეთები და მარაგი ჩატში; სჭირდება ბოტი",
  edit: "რედაქტირება", integrations: "ინტეგრაციები", hooks_note: "მოვლენები გააგზავნე Slack-ში, Discord-ში, Zapier-ში, Make-ში ან ნებისმიერ https მისამართზე. Slack-სა და Discord-ს მისდის ტექსტი, სხვებს — ხელმოწერილი JSON.", newhook: "+ Webhook", hook_url: "მისამართი (https)", hook_name: "სახელი", events: "მოვლენები",
  ev_order: "ახალი შეკვეთა", ev_refund: "დაბრუნება", ev_low_stock: "მარაგი იწურება", ev_support: "მხარდაჭერის პასუხი", test: "ტესტი", sent_ok: "მივიდა", sent_bad: "ვერ მივიდა", digest: "დღის შეჯამება ელფოსტით", digest_d: "ყოველ დილით: გუშინდელი შემოსავალი, შეკვეთები, თვითღირებულება, დაბრუნებები და მარაგი — მფლობელის ელფოსტაზე.",
  support: "მხარდაჭერა", support_d: "ჰკითხე Ghostdesk-ის გუნდს. ვპასუხობთ აქ და ელფოსტით.", newticket: "+ ახალი კითხვა", noticket: "კითხვები ჯერ არ არის.", suspended_msg: "ამ რესტორნის ანგარიში შეჩერებულია. დაუკავშირდი Midnight Ghost Studio-ს.", e_suspended: "ამ რესტორნის ანგარიში შეჩერებულია. დაუკავშირდი Midnight Ghost Studio-ს.", e_url: "გამოიყენე https:// მისამართი" });

const curFmt = (v, c, d = 0) => { const n = fmt(v, d); return c === "GEL" ? `${n} ₾` : c === "USD" ? `$${n}` : LANG === "fr" ? `${n} €` : `€${n}`; };
const byCur = rows => { const m = {}; for (const [v, c] of rows) m[c] = (m[c] || 0) + v; return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([c, v]) => curFmt(v, c)).join(" · ") || "–"; };
const ago = ts => { if (!ts) return t("never"); const m = Math.round((Date.now() - ts) / 60000); return m < 60 ? `${m}′` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} ${t("days")}`; };
const sTag = st => `<span class="tag ${st === "active" ? "ok" : st === "overdue" ? "bad" : st === "suspended" ? "mutet" : "info"}">${t("s_" + (st || "trial"))}</span>`;
function demoAnns() { return [{ id: "ann1", title: L("ახალი: სამზარეულოს ეკრანი", "New: kitchen display", "Nouveau : écran cuisine"), body: L("შეკვეთები სალაროდან სამზარეულოში წამებში.", "Tickets go from the till to the kitchen in seconds. Open Kitchen in the menu.", "Les tickets passent de la caisse à la cuisine en quelques secondes."), level: "ok", active: true, t: Date.now() - 864e5 }]; }
function fakeAdmin() {
  seed = 11; const now = Date.now(), D = 864e5, iso = d => ds(new Date(now + d * D));
  const R = [["Ghost Burger · Nice", "EUR", 21, "pro", "active"], ["Le Petit Four", "EUR", 140, "starter", "active"], ["Khinkali House", "GEL", 96, "pro", "active"], ["Tbilisi Grill", "GEL", 61, "starter", "overdue"], ["Café Lumière", "EUR", 44, "starter", "active"],
    ["Pasta Lab", "EUR", 33, "pro", "active"], ["Vake Street Food", "GEL", 52, "starter", "active"], ["Sushi Moon", "USD", 5, "trial", "trial"], ["La Socca", "EUR", 2, "trial", "trial"]];
  const P = { trial: 0, starter: 49, pro: 99 }, FN = ["Alex", "Sam", "Nino", "Giorgi", "Léa", "Marco", "Tamar", "Ken", "Inès", "Luka", "Ana", "Hugo", "Mariam", "Paul"], LN = ["Martin", "Rossi", "Beridze", "Kapanadze", "Dubois", "Bianchi", "Lomidze", "Sato", "Moreau", "Gelashvili"];
  const pn = () => `${FN[Math.floor(rnd() * FN.length)]} ${LN[Math.floor(rnd() * LN.length)]}`, users = [];
  const orgs = R.map(([name, cur, age, plan, status], i) => { const id = "o" + (100 + i), created = now - age * D, idle = i === 6, n = idle ? 0 : Math.round(age < 10 ? 40 + rnd() * 120 : 900 + rnd() * 2400), rate = cur === "GEL" ? 21 : cur === "USD" ? 19 : 17.5;
    const own = pn(), slug = name.toLowerCase().replace(/[^a-z]+/g, ""); users.push({ id: "u" + i + "a", org: id, email: `${own.split(" ")[0].toLowerCase()}@${slug}.example`, name: own, role: "owner", active: 1, created, sessions: 1 + Math.floor(rnd() * 3), super: false });
    for (let k = 0; k < 1 + Math.floor(rnd() * 3); k++) { const nmx = pn(); users.push({ id: "u" + i + k, org: id, email: `${nmx.split(" ")[0].toLowerCase()}${k}@${slug}.example`, name: nmx, role: k ? "cashier" : "manager", active: i === 3 && k === 1 ? 0 : 1, created: created + D, sessions: Math.floor(rnd() * 2), super: false }); }
    return { id, name, cur, vat: cur === "GEL" ? 18 : 10, created, owner: { name: own, email: users.find(u => u.org === id && u.role === "owner").email }, users: users.filter(u => u.org === id).length, orders30: n, rev30: r2(n * rate * (.9 + rnd() * .2)), refunds30: i === 4 ? Math.round(n * .07) : Math.round(n * .01), last: idle ? now - 9 * D : now - Math.round(rnd() * 90) * 60e3,
      plan: { id, plan, price: P[plan], cur: "EUR", status, due: status === "overdue" ? iso(-6) : iso(4 + Math.floor(rnd() * 24)), note: "", paid: status === "trial" ? [] : [{ t: now - 25 * D, amount: P[plan] }] } }; });
  users.unshift({ id: "uS", org: "o100", email: "studio@midnightghost.shop", name: "Midnight Ghost Studio", role: "owner", active: 1, created: now - 200 * D, sessions: 2, super: true });
  const daily = Array.from({ length: 30 }, (_, i) => ({ d: iso(i - 29), n: Math.round(220 + i * 4 + rnd() * 70 + ([5, 6].includes(new Date(now + (i - 29) * D).getDay()) ? 80 : 0)) }));
  const tk = (id, oi, subj, msg, st, h, rep) => ({ id, org: orgs[oi].id, orgName: orgs[oi].name, by: orgs[oi].owner.name, email: orgs[oi].owner.email, subject: subj, status: st, t: now - h * 3600e3, msgs: [{ by: orgs[oi].owner.name, admin: false, body: msg, t: now - h * 3600e3 }, ...(rep ? [{ by: "Ghostdesk support", admin: true, body: rep, t: now - (h - 1) * 3600e3 }] : [])] });
  return { now, me: "studio@midnightghost.shop", supers: ["studio@midnightghost.shop"], orgs, users, daily,
    tickets: [tk("t1", 7, "How do I add a second till?", "We open a second counter on Friday. Can two tablets sell at the same time?", "open", 2), tk("t2", 3, "Invoice for December", "Can you send the December invoice with our VAT number?", "open", 5), tk("t3", 1, "Printer for receipts", "Which receipt printer works with Ghostdesk?", "open", 20),
      tk("t4", 8, "Import our menu", "We have our menu in Excel. Can you import it?", "open", 1), tk("t5", 2, "Kitchen screen sound", "Can the kitchen beep louder?", "answered", 30, "Yes: turn the tablet volume up and keep Sound on in the Kitchen page. We'll add a louder tone next week."), tk("t6", 5, "Thanks!", "The new P&L page is great.", "closed", 70, "Thank you, happy to hear it!")],
    anns: [{ id: "ann1", title: "New: kitchen display", body: "Tickets go from the till to the kitchen in seconds. Open Kitchen in the menu.", level: "ok", active: true, t: now - D }, { id: "ann2", title: "Planned maintenance", body: "Sunday 04:00–04:15 (Paris). The till keeps working offline.", level: "warn", active: false, t: now - 9 * D }],
    tasks: [{ id: "k1", title: "Call Tbilisi Grill about the overdue invoice", done: false, due: iso(1), t: now - D }, { id: "k2", title: "Onboard La Socca: import menu from Excel", done: true, due: iso(-1), t: now - 2 * D }, { id: "k3", title: "Record a 60-second Ghostdesk demo video", done: true, due: "", t: now - 6 * D }],
    alog: [["plan", "Tbilisi Grill · starter · 49 EUR · overdue"], ["ann", "New: kitchen display · on"], ["ticket", "Khinkali House · Kitchen screen sound · answered"], ["user", "Paul Moreau <paul1@tbilisigrill.example> · deactivated"], ["plan", "Sushi Moon · trial · 0 EUR · trial"]].map(([act, d], i) => ({ id: "a" + i, t: now - (i * 7 + 1) * 3600e3, by: "studio@midnightghost.shop", act, d })),
    counts: { orgs: 9, users: users.length, sessions: users.reduce((a, u) => a + u.sessions, 0), orders: 48213, ents: 2310, codes: 1, hits: 37 }, integrations: { resend: true, email: true, d1: true, supers: true, cron: true } };
}
async function loadA(force) {
  if (AD && !force) return AD;
  if (!CLOUD) { AD = fakeAdmin(); return AD; }
  adLoading ||= api("/admin/state").then(r => { AD = r; return r; }).finally(() => adLoading = null);
  return adLoading;
}
async function adminRun(local, method, path, body) {
  if (!CLOUD) { local(); return {}; }
  document.body.classList.add("busy");
  try { const r = await api(path, method, body); await loadA(true); return r; } catch (e) { toast(e.code === "net" ? t("needs_net") : errMsg(e), "var(--red)"); throw e; } finally { document.body.classList.remove("busy"); }
}
function aflags() { const out = []; if (!AD) return out; for (const o of AD.orgs) { const age = (AD.now - o.created) / DAYMS, st = o.plan?.status;
  if (age <= 14) out.push({ o, k: "new", c: "info" }); if (o.orders30 >= 50 && o.refunds30 / o.orders30 > .05) out.push({ o, k: "refunds", c: "bad", v: pct(o.refunds30 / o.orders30) });
  if (age > 7 && (!o.last || AD.now - o.last > 7 * DAYMS)) out.push({ o, k: "idle", c: "warn" }); if (st === "overdue") out.push({ o, k: "overdue", c: "bad" }); if (st === "suspended") out.push({ o, k: "susp", c: "mutet" }); } return out; }
function adminBadges() { return { a_tasks: AD.tasks.filter(k => !k.done).length, a_clients: AD.orgs.filter(o => AD.now - o.created < 7 * DAYMS).length, a_support: AD.tickets.filter(k => k.status === "open").length, a_mod: aflags().length, a_fin: AD.orgs.filter(o => o.plan?.status === "overdue").length }; }
function bars(host, labels, vals, color, f = v => fmt(v)) {
  const W = 760, H = 200, B = 22, mx = Math.max(1, ...vals) * 1.1, bw = (W - 10) / vals.length;
  const gid = "b" + Math.random().toString(36).slice(2, 7);
  host.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".28"/></linearGradient></defs>${[.5, 1].map(k => `<line class="gl" x1="0" x2="${W}" y1="${(H - B) * (1 - k / 1.1)}" y2="${(H - B) * (1 - k / 1.1)}"/>`).join("")}${vals.map((v, i) => { const h = v / mx * (H - B - 6); return `<rect x="${(i * bw + 2).toFixed(1)}" y="${(H - B - h).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="url(#${gid})" opacity="${i === vals.length - 1 ? .55 : 1}"><title>${labels[i]} · ${f(v)}</title></rect>`; }).join("")}
    ${labels.map((l, i) => i % Math.ceil(labels.length / 8) === 0 ? `<text class="ax" x="${(i * bw + bw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${l.slice(8)}.${l.slice(5, 7)}</text>` : "").join("")}</svg>`;
}
const aview = fn => async function () { $("#view").innerHTML = `<div class="card"><p class="empty">${t("loading")}</p></div>`; try { await loadA(); } catch (e) { $("#view").innerHTML = `<div class="card"><p class="empty">${esc(errMsg(e))}</p></div>`; return; } if (!APAGES.includes(page)) return; shell(); fn(); };
const orgName = id => AD.orgs.find(o => o.id === id)?.name || id;
const kpi = (l, v, sm = "", c = "") => `<div class="card kpi"><div class="lab">${l}</div><div class="v num"${c ? ` style="color:${c}"` : ""}>${v}</div>${sm ? `<small>${sm}</small>` : ""}</div>`;
const mrrOf = () => byCur(AD.orgs.filter(o => o.plan && ["active", "overdue"].includes(o.plan.status)).map(o => [o.plan.price, o.plan.cur]));

VIEWS.a_over = aview(() => {
  const active = AD.orgs.filter(o => o.plan?.status !== "suspended"), o30 = AD.orgs.reduce((a, o) => a + o.orders30, 0), news = AD.orgs.filter(o => AD.now - o.created < 30 * DAYMS);
  $("#view").innerHTML = `<div class="grid g4">${kpi(t("restaurants"), fmt(active.length), `${news.length} ${t("signups").toLowerCase()} · ${t("d30")}`)}${kpi(t("users_n"), fmt(AD.users.length), `${fmt(AD.counts.sessions)} ${t("sessions").toLowerCase()}`)}${kpi(t("orders") + " · " + t("d30"), fmt(o30))}${kpi(t("mrr"), mrrOf())}</div>
    <div class="grid g21 mt"><div class="card"><div class="ch"><div><h3>${t("orders")}</h3><p class="sub">${t("byday")} · ${t("d30")} · ${t("restaurants").toLowerCase()}: ${AD.orgs.length}</p></div></div><div id="aoc"></div></div>
    <div class="card"><div class="ch"><h3>${t("a_support")}</h3><a class="r btn sm g" href="#a_support">${t("open_c")}</a></div>${AD.tickets.filter(k => k.status === "open").slice(0, 5).map(k => `<div class="li2"><b>${esc(k.subject)}</b><small>${esc(k.orgName)} · ${ago(k.t)}</small></div>`).join("") || `<p class="empty">—</p>`}</div></div>
    <div class="grid g2 mt"><div class="card"><div class="ch"><h3>${t("gmv")} · ${t("d30")}</h3></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("a_clients")}</th><th class="n">${t("orders")}</th><th class="n">${t("revenue")}</th><th>${t("lastact")}</th></tr></thead><tbody>${AD.orgs.slice().sort((a, b) => b.orders30 - a.orders30).slice(0, 8).map(o => `<tr class="click" data-o="${esc(o.id)}"><td><b>${esc(o.name)}</b></td><td class="n num">${fmt(o.orders30)}</td><td class="n num">${curFmt(o.rev30, o.cur)}</td><td style="color:var(--mute)">${ago(o.last)}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="card"><div class="ch"><h3>${t("signups")}</h3></div>${news.map(o => `<div class="li2 click" data-o="${esc(o.id)}"><b>${esc(o.name)}</b><small>${esc(o.owner?.name || "")} · ${new Date(o.created).toLocaleDateString(loc())} · ${sTag(o.plan?.status)}</small></div>`).join("") || `<p class="empty">—</p>`}</div></div>`;
  bars($("#aoc"), AD.daily.map(d => d.d), AD.daily.map(d => d.n), "#8b7cff");
  $("#view").onclick = e => { const r = e.target.closest("[data-o]"); if (r) clientDrawer(r.dataset.o); };
});
VIEWS.a_tasks = aview(() => {
  $("#view").innerHTML = `<div class="card" style="max-width:820px"><form id="tf" class="taskadd"><input class="in" id="tt" maxlength="160" placeholder="${t("newtask")}…"><input class="in" id="td" type="date"><button class="btn">${t("save")}</button></form>
    <ul class="tasks">${AD.tasks.map(k => `<li class="${k.done ? "done" : ""}" data-id="${esc(k.id)}"><label><input type="checkbox" ${k.done ? "checked" : ""}> <span>${esc(k.title)}</span></label>${k.due ? `<span class="tag ${!k.done && k.due < ds(new Date()) ? "bad" : "mutet"}">${k.due}</span>` : ""}<button class="btn sm g" data-del aria-label="${t("del")}">${XI}</button></li>`).join("") || `<li class="empty">—</li>`}</ul></div>`;
  $("#tf").onsubmit = e => { e.preventDefault(); const title = $("#tt").value.trim(); if (!title) return; const k = { id: uid("k"), title, due: $("#td").value, done: false, t: Date.now() };
    adminRun(() => AD.tasks.unshift(k), "PUT", "/admin/task/" + k.id, { json: k }).then(rerender, () => {}); };
  $(".tasks").onchange = e => { const li = e.target.closest("li[data-id]"); const k = AD.tasks.find(x => x.id === li.dataset.id); const j = { ...k, done: e.target.checked }; adminRun(() => Object.assign(k, j), "PUT", "/admin/task/" + k.id, { json: j }).then(rerender, () => {}); };
  $(".tasks").onclick = e => { const b = e.target.closest("[data-del]"); if (!b) return; const id = b.closest("li").dataset.id; adminRun(() => AD.tasks = AD.tasks.filter(x => x.id !== id), "DELETE", "/admin/task/" + id).then(rerender, () => {}); };
});
let auQ = "", auOrg = "", auRole = "", auSt = "";
const RDESC = () => ({ owner: L("ყველაფერი: ფინანსები, გუნდი, პარამეტრები", "Everything: money, team and settings", "Tout : finances, équipe et réglages"),
  manager: L("სალარო, სამზარეულო, მარაგი, მენიუ. ხარჯებისა და გუნდის გარეშე", "Till, kitchen, stock and menu. No expenses or team", "Caisse, cuisine, stock et menu. Sans charges ni équipe"),
  cashier: L("მხოლოდ სალარო და სამზარეულო. მოგებას ვერ ხედავს", "Till and kitchen only. Never sees profit", "Caisse et cuisine uniquement. Ne voit jamais la marge") });
const ROLE_C = { owner: "vio", manager: "info", cashier: "mutet" };
const initials = n => esc(String(n || "?").split(/\s+/).map(x => x[0] || "").join("").slice(0, 2).toUpperCase());
const roleCards = sel => `<div class="rcards">${["owner", "manager", "cashier"].map(r => `<label class="rcard"><input type="radio" name="frole" value="${r}" ${r === sel ? "checked" : ""}><span><b>${t(r)}</b><small>${RDESC()[r]}</small></span></label>`).join("")}</div>`;
const orgOpts = sel => AD.orgs.slice().sort((x, y) => x.name.localeCompare(y.name)).map(o => `<option value="${esc(o.id)}" ${o.id === sel ? "selected" : ""}>${esc(o.name)}${o.owner ? " · " + esc(o.owner.name) : ""}</option>`).join("");
function auAlog(d) { AD.alog.unshift({ id: uid("a"), t: Date.now(), by: AD.me, act: "user", d }); }
function orgRefresh(id) { const o = AD.orgs.find(x => x.id === id); if (!o) return; o.users = AD.users.filter(u => u.org === id).length; const own = AD.users.find(u => u.org === id && u.role === "owner" && u.active); o.owner = own ? { name: own.name, email: own.email } : null; }
VIEWS.a_users = aview(() => {
  const ON = L("აქტიური", "Active", "Actif"), OFF = L("გამორთული", "Off", "Désactivé");
  const cnt = k => AD.users.filter(u => k === "inactive" ? !u.active : u.role === k).length;
  $("#topR").innerHTML = `<button class="btn" id="aunew">+ ${L("ახალი ანგარიში", "New account", "Nouveau compte")}</button>`;
  $("#view").innerHTML = `<div class="grid g4 auk">${kpi(L("ყველა ანგარიში", "All accounts", "Tous les comptes"), fmt(AD.users.length), `${fmt(AD.orgs.length)} ${t("restaurants").toLowerCase()}`)}${kpi(t("owner"), fmt(cnt("owner")))}${kpi(`${t("manager")} · ${t("cashier")}`, `${fmt(cnt("manager"))} · ${fmt(cnt("cashier"))}`)}${kpi(L("გამორთული", "Turned off", "Désactivés"), fmt(cnt("inactive")), "", cnt("inactive") ? "var(--amber)" : "")}</div>
    <div class="card mt"><div class="aubar"><label class="search">${SI}<input id="auq" placeholder="${L("სახელი, ელფოსტა ან რესტორანი", "Name, email or restaurant", "Nom, e-mail ou restaurant")}" value="${esc(auQ)}"></label>
      <select class="in" id="auorg"><option value="">${L("ყველა რესტორანი", "All restaurants", "Tous les restaurants")}</option>${orgOpts(auOrg)}</select>
      <div class="seg" id="aurole">${[["", L("ყველა როლი", "All roles", "Tous les rôles")], ["owner", t("owner")], ["manager", t("manager")], ["cashier", t("cashier")]].map(([k, l]) => `<button data-k="${k}" class="${k === auRole ? "on" : ""}">${l}</button>`).join("")}</div>
      <div class="seg" id="aust">${[["", L("ყველა", "All", "Tous")], ["on", ON], ["off", OFF]].map(([k, l]) => `<button data-k="${k}" class="${k === auSt ? "on" : ""}">${l}</button>`).join("")}</div></div>
    <div class="scroll"><table class="tbl autbl"><thead><tr><th>${L("ადამიანი", "Person", "Personne")}</th><th>${L("რესტორანი", "Restaurant", "Restaurant")}</th><th>${t("role")}</th><th>${t("status")}</th><th class="n">${t("sessions")}</th><th></th></tr></thead><tbody id="aut"></tbody></table></div><p class="note" id="aun" style="margin-top:10px"></p></div>`;
  const draw = () => { const q = auQ.toLowerCase().trim();
    const list = AD.users.filter(u => (!q || (u.name + " " + u.email + " " + orgName(u.org)).toLowerCase().includes(q)) && (!auOrg || u.org === auOrg) && (!auRole || u.role === auRole) && (!auSt || (auSt === "on" ? u.active : !u.active)));
    $("#aut").innerHTML = list.map(u => `<tr class="click" data-id="${esc(u.id)}"><td><div class="who"><span class="av">${initials(u.name)}</span><div><b>${esc(u.name)}${u.super ? ` <span class="tag vio">${t("super")}</span>` : ""}</b><small>${esc(u.email)}</small><small class="mo">${esc(orgName(u.org))} · ${t(u.role)}${u.active ? "" : " · " + OFF}</small></div></div></td>
      <td><button class="lnk" data-org="${esc(u.org)}">${esc(orgName(u.org))}</button></td><td><span class="tag ${ROLE_C[u.role] || ""}">${t(u.role)}</span></td>
      <td>${u.active ? `<span class="tag ok">${ON}</span>` : `<span class="tag bad">${OFF}</span>`}</td><td class="n num">${u.sessions}</td><td class="n"><span class="chev" aria-hidden="true">›</span></td></tr>`).join("")
      || `<tr><td colspan="6"><div class="empty"><p>${t("noresults")}</p>${q || auOrg || auRole || auSt ? `<button class="btn sm g" id="auclr" style="margin-top:8px">${L("ფილტრების გასუფთავება", "Clear filters", "Effacer les filtres")}</button>` : ""}</div></td></tr>`;
    $("#aun").textContent = `${fmt(list.length)} / ${fmt(AD.users.length)} · ${L("დააჭირე ადამიანს როლის, რესტორნის ან სტატუსის შესაცვლელად.", "Tap a person to change their role, restaurant or status.", "Touchez une personne pour changer son rôle, son restaurant ou son statut.")}`;
    if ($("#auclr")) $("#auclr").onclick = () => { auQ = auOrg = auRole = auSt = ""; rerender(); }; };
  draw();
  $("#auq").oninput = e => { auQ = e.target.value; draw(); };
  $("#auorg").onchange = e => { auOrg = e.target.value; draw(); };
  $("#aurole").onclick = e => { const b = e.target.closest("button"); if (!b) return; auRole = b.dataset.k; $$("#aurole button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#aust").onclick = e => { const b = e.target.closest("button"); if (!b) return; auSt = b.dataset.k; $$("#aust button").forEach(x => x.classList.toggle("on", x === b)); draw(); };
  $("#aut").onclick = e => { const o = e.target.closest("[data-org]"); if (o) { e.stopPropagation(); return clientDrawer(o.dataset.org); } const r = e.target.closest("tr[data-id]"); if (r) userDrawer(r.dataset.id); };
  $("#aunew").onclick = () => newUserDrawer(auOrg);
});
function newUserDrawer(orgId) {
  const hasOrgs = AD.orgs.length > 0; let mode = hasOrgs ? "old" : "new";
  openDrawer(`<header><h3>${L("ახალი ანგარიში", "New account", "Nouveau compte")}</h3><button class="btn g sm" style="margin-left:auto" id="dx" aria-label="${t("close")}">${XI}</button></header><div class="body">
    <div class="step"><span class="sn">1</span><div><b>${L("რომელ რესტორანში მუშაობს?", "Which restaurant do they work at?", "Dans quel restaurant travaille-t-il ?")}</b></div></div>
    <div class="seg wide" id="nmode">${hasOrgs ? `<button data-k="old" class="on">${L("არსებული რესტორანი", "Existing restaurant", "Restaurant existant")}</button>` : ""}<button data-k="new" class="${hasOrgs ? "" : "on"}">+ ${L("ახალი რესტორანი", "New restaurant", "Nouveau restaurant")}</button></div>
    <div id="nold" ${hasOrgs ? "" : "hidden"}><label class="f">${L("რესტორანი", "Restaurant", "Restaurant")}<select class="in" id="norg">${orgOpts(orgId || "")}</select></label><small class="note" id="norgi"></small></div>
    <div id="nnew" ${hasOrgs ? "hidden" : ""}><label class="f">${L("რესტორნის სახელი", "Restaurant name", "Nom du restaurant")}<input class="in" id="non" maxlength="80" placeholder="${L("მაგ. Pasta Lab", "e.g. Pasta Lab", "ex. Pasta Lab")}"></label>
      <div class="fr"><label class="f">${t("currency")}<select class="in" id="noc"><option>EUR</option><option>GEL</option><option>USD</option></select></label><label class="f">${t("vatrate")}<input class="in num" id="nov" type="number" min="0" max="40" step="0.5" value="10"></label></div></div>
    <div class="step"><span class="sn">2</span><div><b>${L("ვინ არის?", "Who is it?", "Qui est-ce ?")}</b></div></div>
    <div class="fr"><label class="f">${t("name")}<input class="in" id="nnm" maxlength="80" autocomplete="off"></label><label class="f">${t("email")}<input class="in" id="nem" type="email" maxlength="160" autocomplete="off" inputmode="email"></label></div>
    <div class="step"><span class="sn">3</span><div><b>${L("რა შეუძლია?", "What can they do?", "Que peut-il faire ?")}</b></div></div>
    ${roleCards("cashier")}
    <label class="tog"><input type="checkbox" id="ninv" checked><span><b>${L("მისასალმებელი წერილის გაგზავნა", "Send a welcome email", "Envoyer un e-mail de bienvenue")}</b><small>${L("ბმული და ახსნა: შესვლა ერთჯერადი კოდით, პაროლის გარეშე.", "A link and a short note: they sign in with a one-time code, no password.", "Un lien et une note : connexion par code à usage unique, sans mot de passe.")}</small></span></label>
    <p class="err" id="nerr" hidden></p></div>
    <footer><button class="btn g" id="ncan">${t("cancel")}</button><button class="btn" id="nsave">${L("ანგარიშის შექმნა", "Create account", "Créer le compte")}</button></footer>`, d => {
    const info = () => { const o = AD.orgs.find(x => x.id === $("#norg", d).value); $("#norgi", d).textContent = o ? `${o.users} ${t("users_n").toLowerCase()} · ${L("მფლობელი", "owner", "propriétaire")}: ${o.owner ? o.owner.name : "—"}` : ""; };
    if (hasOrgs) { info(); $("#norg", d).onchange = info; }
    $("#nmode", d).onclick = e => { const b = e.target.closest("button"); if (!b) return; mode = b.dataset.k; $$("#nmode button", d).forEach(x => x.classList.toggle("on", x === b)); $("#nold", d).hidden = mode !== "old"; $("#nnew", d).hidden = mode !== "new";
      if (mode === "new") { const own = $$("[name=frole]", d).find(x => x.value === "owner"); own.checked = true; $("#non", d).focus(); } };
    $("#noc", d).onchange = e => { $("#nov", d).value = e.target.value === "GEL" ? 18 : e.target.value === "USD" ? 0 : 10; };
    $("#dx", d).onclick = $("#ncan", d).onclick = closeDrawer;
    const err = m => { const x = $("#nerr", d); x.textContent = m; x.hidden = !m; };
    $("#nsave", d).onclick = () => {
      const name = $("#nnm", d).value.trim(), email = $("#nem", d).value.trim().toLowerCase(), role = $$("[name=frole]", d).find(x => x.checked)?.value || "cashier", invite = $("#ninv", d).checked;
      const newOrg = mode === "new" ? { name: $("#non", d).value.trim(), cur: $("#noc", d).value, vat: +$("#nov", d).value || 0 } : null, org = mode === "old" ? $("#norg", d).value : "";
      if (mode === "new" && !newOrg.name) { err(L("ჩაწერე რესტორნის სახელი", "Enter the restaurant name", "Saisissez le nom du restaurant")); return $("#non", d).focus(); }
      if (!name) { err(L("ჩაწერე სახელი", "Enter a name", "Saisissez un nom")); return $("#nnm", d).focus(); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err(L("ელფოსტა არასწორია", "This email doesn't look right", "Cette adresse e-mail semble incorrecte")); return $("#nem", d).focus(); }
      if (AD.users.some(u => u.email === email)) { err(t("e_email_taken")); return $("#nem", d).focus(); }
      err("");
      const local = () => { let oid = org; if (newOrg) { oid = uid("o"); AD.orgs.push({ id: oid, name: newOrg.name, cur: newOrg.cur, vat: newOrg.vat, created: Date.now(), owner: null, users: 0, orders30: 0, rev30: 0, refunds30: 0, last: 0, plan: { id: oid, plan: "trial", price: 0, cur: "EUR", status: "trial", due: "", note: "", paid: [] } }); }
        AD.users.unshift({ id: uid("u"), org: oid, email, name, role, active: 1, created: Date.now(), sessions: 0, super: false }); orgRefresh(oid); auAlog(`${name} <${email}> · ${role} · ${orgName(oid)} · created`); };
      adminRun(local, "POST", "/admin/user", { name, email, role, invite, lang: LANG, ...(newOrg ? { newOrg } : { org }) })
        .then(r => { closeDrawer(); toast(`${name} · ${L("ანგარიში შეიქმნა", "account created", "compte créé")}${invite && (r.mailed || !CLOUD) ? " · " + L("წერილი გაიგზავნა", "email sent", "e-mail envoyé") : ""}`); auOrg = ""; rerender(); }, e => err(errMsg(e)));
    };
    setTimeout(() => (hasOrgs ? $("#nnm", d) : $("#non", d)).focus(), 60);
  });
}
function userDrawer(id) {
  const u = AD.users.find(x => x.id === id); if (!u) return;
  const me = u.email === AD.me, locked = u.super || me, o = AD.orgs.find(x => x.id === u.org);
  openDrawer(`<header><div class="who"><span class="av">${initials(u.name)}</span><div><h3>${esc(u.name)}</h3><small>${esc(u.email)}</small></div></div><button class="btn g sm" style="margin-left:auto" id="dx" aria-label="${t("close")}">${XI}</button></header><div class="body">
    ${locked ? `<p class="note box">${L("ეს სტუდიის ადმინის ანგარიშია: მისი როლი, რესტორანი და სტატუსი დაცულია.", "This is a studio admin account: its role, restaurant and status are protected.", "Compte administrateur du studio : son rôle, son restaurant et son statut sont protégés.")}</p>` : ""}
    <label class="f">${t("name")}<input class="in" id="unm" maxlength="80" value="${esc(u.name)}"></label>
    <label class="f">${L("რესტორანი", "Restaurant", "Restaurant")}<select class="in" id="uorg" ${locked ? "disabled" : ""}>${orgOpts(u.org)}</select></label>
    <small class="note" id="umove" hidden>${L("გადატანისას ადამიანი ძველი რესტორნიდან გამოვა და ახალში შესასვლელად ხელახლა შევა.", "Moving signs them out; next time they sign in they land in the new restaurant.", "Le déplacement le déconnecte ; à la prochaine connexion il arrive dans le nouveau restaurant.")}</small>
    <div><div class="lab2">${t("role")}</div>${locked ? `<p><span class="tag ${ROLE_C[u.role]}">${t(u.role)}</span></p>` : roleCards(u.role)}</div>
    ${locked ? "" : `<label class="tog"><input type="checkbox" id="uact" ${u.active ? "checked" : ""}><span><b>${L("ანგარიში აქტიურია", "Account is active", "Compte actif")}</b><small>${L("გამორთვისას შესვლა იბლოკება, მონაცემები რჩება.", "Turning it off blocks sign-in and keeps the data.", "Désactivé, la connexion est bloquée et les données restent.")}</small></span></label>`}
    <div class="card" style="animation:none"><div class="costbox"><div><small>${t("sessions")}</small><b class="num">${u.sessions}</b></div><div><small>${t("created")}</small><b>${new Date(u.created).toLocaleDateString(loc())}</b></div></div>
      ${o ? `<p class="note" style="margin-top:8px">${esc(o.name)} · ${o.users} ${t("users_n").toLowerCase()} · <button class="lnk" id="uorgo">${L("რესტორნის გახსნა", "Open restaurant", "Ouvrir le restaurant")}</button></p>` : ""}</div>
    <p class="err" id="uerr" hidden></p></div>
    <footer>${locked ? "" : `<button class="btn red" id="udel" style="margin-right:auto">${t("del")}</button>`}<button class="btn g" id="uout" ${u.sessions ? "" : "disabled"}>${t("forcelogout")}</button><button class="btn" id="usave">${t("save")}</button></footer>`, d => {
    const err = m => { const x = $("#uerr", d); x.textContent = m; x.hidden = !m; };
    $("#dx", d).onclick = closeDrawer;
    if ($("#uorgo", d)) $("#uorgo", d).onclick = () => clientDrawer(u.org);
    if (!locked) $("#uorg", d).onchange = e => { $("#umove", d).hidden = e.target.value === u.org; };
    $("#uout", d).onclick = () => adminRun(() => { u.sessions = 0; auAlog(`${u.name} <${u.email}> · signed out`); }, "PATCH", "/admin/user/" + u.id, { logout: true }).then(() => { closeDrawer(); toast(`${u.name} · ${L("ყველგან გამოვიდა", "signed out everywhere", "déconnecté partout")}`); rerender(); }, e => err(errMsg(e)));
    $("#usave", d).onclick = () => {
      const body = {}, name = $("#unm", d).value.trim(); if (!name) return err(L("ჩაწერე სახელი", "Enter a name", "Saisissez un nom"));
      if (name !== u.name) body.name = name;
      if (!locked) { const org = $("#uorg", d).value, role = $$("[name=frole]", d).find(x => x.checked)?.value, act = $("#uact", d).checked ? 1 : 0;
        if (org !== u.org) body.org = org; if (role && role !== u.role) body.role = role; if (act !== u.active) body.active = act;
        const leavesOrg = u.role === "owner" && u.active && (body.org || (body.role && body.role !== "owner") || body.active === 0);
        if (leavesOrg && !AD.users.some(x => x.org === u.org && x.id !== u.id && x.role === "owner" && x.active)) return err(t("e_last_owner")); }
      if (!Object.keys(body).length) return closeDrawer();
      const old = u.org;
      adminRun(() => { Object.assign(u, body); if (body.org) u.sessions = 0; if (body.active === 0) u.sessions = 0; orgRefresh(old); orgRefresh(u.org); auAlog(`${u.name} <${u.email}> · ${Object.keys(body).join(", ")}`); }, "PATCH", "/admin/user/" + u.id, body)
        .then(() => { closeDrawer(); toast(`${u.name} · ${t("saved")}`); rerender(); }, e => err(errMsg(e)));
    };
    if ($("#udel", d)) $("#udel", d).onclick = () => {
      if (u.role === "owner" && u.active && !AD.users.some(x => x.org === u.org && x.id !== u.id && x.role === "owner" && x.active) && (AD.users.some(x => x.org === u.org && x.id !== u.id) || (o && o.orders30))) return err(t("e_last_owner"));
      dlg(`<h3>${L("ანგარიშის წაშლა?", "Delete this account?", "Supprimer ce compte ?")}</h3><p style="margin:8px 0 4px"><b>${esc(u.name)}</b> · ${esc(u.email)}<br>${esc(orgName(u.org))} · ${t(u.role)}</p>
        <p class="note">${L("ადამიანი ვეღარ შევა. გაყიდვები და ჩანაწერები რესტორანში რჩება. თუ მხოლოდ დროებით გინდა, უმჯობესია გამორთო.", "They can no longer sign in. Sales and records stay with the restaurant. If it's only for a while, turning the account off is better.", "La personne ne pourra plus se connecter. Les ventes et données restent au restaurant. Pour une pause, mieux vaut désactiver le compte.")}</p>
        <div class="row"><button class="btn g" id="dno">${t("cancel")}</button><button class="btn red" id="dyes">${t("del")}</button></div>`, g => {
        $("#dno", g).onclick = () => g.close();
        $("#dyes", g).onclick = () => { g.close(); adminRun(() => { AD.users = AD.users.filter(x => x.id !== u.id); orgRefresh(u.org); auAlog(`${u.name} <${u.email}> · deleted`); }, "DELETE", "/admin/user/" + u.id)
          .then(() => { closeDrawer(); toast(`${u.name} · ${L("წაიშალა", "deleted", "supprimé")}`); rerender(); }, e => err(errMsg(e))); };
      });
    };
  });
}
VIEWS.a_roles = aview(() => {
  const Y = '<span class="yes">✓</span>', NO = '<span class="no">–</span>', rows = [["pm_sell", 1, 1, 1, 1], ["pm_kds", 1, 1, 1, 1], ["pm_disc", "50%", "50%", "50%", "15%"], ["pm_refund", 1, 1, 1, 0], ["pm_menu", 1, 1, 1, 0], ["pm_stock", 1, 1, 1, 0], ["pm_fin", 1, 1, 0, 0], ["pm_team", 1, 1, 0, 0], ["pm_plat", 1, 0, 0, 0]];
  $("#view").innerHTML = `<div class="grid g21"><div class="card"><div class="scroll"><table class="tbl perm"><thead><tr><th>${t("perm")}</th><th>${t("super")}</th><th>${t("owner")}</th><th>${t("manager")}</th><th>${t("cashier")}</th></tr></thead><tbody>
    ${rows.map(([k, ...v]) => `<tr><td>${t(k)}</td>${v.map(x => `<td>${x === 1 ? Y : x === 0 ? NO : `<b>${x}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>
    <div class="card"><h3>${t("supers")}</h3>${AD.supers.map(e => `<div class="li2"><b>${esc(e)}</b><small>${t("super")}</small></div>`).join("")}<p class="note" style="margin-top:10px">${t("supers_note")}</p>
    <div style="margin-top:14px;display:grid;gap:6px">${["owner", "manager", "cashier"].map(r => `<div class="li2"><b>${t(r)}</b><small>${fmt(AD.users.filter(u => u.role === r).length)} · ${t("r_" + r + "_d")}</small></div>`).join("")}</div></div></div>`;
});
let acQ = "";
VIEWS.a_clients = aview(() => {
  $("#view").innerHTML = `<div class="grid g4">${kpi(t("restaurants"), fmt(AD.orgs.length))}${kpi(t("s_active"), fmt(AD.orgs.filter(o => o.plan?.status === "active").length))}${kpi(t("s_trial"), fmt(AD.orgs.filter(o => !o.plan || o.plan.status === "trial").length))}${kpi(t("s_overdue"), fmt(AD.orgs.filter(o => o.plan?.status === "overdue").length), "", "var(--red)")}</div>
    <div class="card mt"><div class="ch"><label class="search">${SI}<input id="acq" placeholder="${t("search")}" value="${esc(acQ)}"></label></div><div class="scroll"><table class="tbl"><thead><tr><th>${t("a_clients")}</th><th>${t("owner_c")}</th><th>${t("plan")}</th><th class="n">${t("users_n")}</th><th class="n">${t("orders")} · ${t("d30")}</th><th class="n">${t("revenue")}</th><th>${t("lastact")}</th><th>${t("created")}</th></tr></thead><tbody id="act"></tbody></table></div></div>`;
  const draw = () => { const q = acQ.toLowerCase(); $("#act").innerHTML = AD.orgs.filter(o => !q || (o.name + (o.owner?.email || "")).toLowerCase().includes(q)).map(o => `<tr class="click" data-o="${esc(o.id)}"><td><b>${esc(o.name)}</b></td><td style="color:var(--mute)">${esc(o.owner?.email || "")}</td><td>${o.plan ? t("p_" + o.plan.plan) : t("p_trial")} ${sTag(o.plan?.status)}</td><td class="n num">${o.users}</td><td class="n num">${fmt(o.orders30)}</td><td class="n num">${curFmt(o.rev30, o.cur)}</td><td style="color:var(--mute)">${ago(o.last)}</td><td class="num" style="color:var(--mute)">${new Date(o.created).toLocaleDateString(loc())}</td></tr>`).join("") || `<tr><td colspan="8" class="empty">${t("noresults")}</td></tr>`; };
  draw(); $("#acq").oninput = e => { acQ = e.target.value; draw(); }; $("#act").onclick = e => { const r = e.target.closest("[data-o]"); if (r) clientDrawer(r.dataset.o); };
});
function clientDrawer(id) {
  const o = AD.orgs.find(x => x.id === id); if (!o) return; const p = o.plan || { plan: "trial", price: 0, cur: "EUR", status: "trial", due: "", note: "", paid: [] };
  openDrawer(`<header><h3>${esc(o.name)}</h3><button class="btn g sm" style="margin-left:auto" id="dx">${XI}</button></header><div class="body">
    <div class="costbox"><div><small>${t("orders")} · ${t("d30")}</small><b class="num">${fmt(o.orders30)}</b></div><div><small>${t("revenue")}</small><b class="num">${curFmt(o.rev30, o.cur)}</b></div><div><small>${t("refunds")}</small><b class="num">${fmt(o.refunds30)}</b></div><div><small>${t("lastact")}</small><b>${ago(o.last)}</b></div></div>
    <div class="card" style="animation:none"><h3>${t("owner_c")}</h3><p style="margin-top:6px"><b>${esc(o.owner?.name || "–")}</b> · <a class="lnk" href="mailto:${esc(o.owner?.email || "")}">${esc(o.owner?.email || "")}</a></p><p class="note" style="margin-top:4px">${o.cur} · ${t("vat")} ${o.vat}% · ${t("created")} ${new Date(o.created).toLocaleDateString(loc())} · ${o.users} ${t("users_n").toLowerCase()}</p></div>
    <div class="card" style="animation:none"><div class="ch" style="margin-bottom:6px"><h3>${L("გუნდი", "Team", "Équipe")}</h3><button class="r btn sm" id="padd">+ ${L("თანამშრომლის დამატება", "Add a person", "Ajouter une personne")}</button></div>${AD.users.filter(x => x.org === id).map(x => `<div class="li2 click" data-u="${esc(x.id)}"><b>${esc(x.name)} <span class="tag ${ROLE_C[x.role] || ""}">${t(x.role)}</span>${x.active ? "" : ` <span class="tag bad">${L("გამორთული", "Off", "Désactivé")}</span>`}</b><small>${esc(x.email)}</small></div>`).join("") || `<p class="empty">—</p>`}</div>
    <div class="card" style="animation:none"><h3 style="margin-bottom:10px">${t("plan")}</h3><div class="fr"><label class="f">${t("plan")}<select class="in" id="pp">${["trial", "starter", "pro", "custom"].map(k => `<option value="${k}" ${k === p.plan ? "selected" : ""}>${t("p_" + k)}</option>`).join("")}</select></label>
      <label class="f">${t("price")} / ${L("თვე", "month", "mois")}<input class="in num" id="ppr" type="number" min="0" step="1" value="${p.price}"></label><label class="f">${t("currency")}<select class="in" id="pcu">${["EUR", "USD", "GEL"].map(c => `<option ${c === p.cur ? "selected" : ""}>${c}</option>`).join("")}</select></label></div>
      <div class="fr" style="margin-top:10px"><label class="f">${t("status")}<select class="in" id="pst">${["trial", "active", "overdue", "suspended"].map(k => `<option value="${k}" ${k === p.status ? "selected" : ""}>${t("s_" + k)}</option>`).join("")}</select></label><label class="f">${t("due")}<input class="in" id="pdu" type="date" value="${p.due || ""}"></label></div>
      <label class="f" style="margin-top:10px">${t("note")}<input class="in" id="pno" maxlength="300" value="${esc(p.note || "")}"></label>
      ${(p.paid || []).length ? `<p class="note" style="margin-top:8px">${p.paid.slice(-4).reverse().map(x => `${new Date(x.t).toLocaleDateString(loc())} · ${curFmt(x.amount, p.cur)}`).join(" · ")}</p>` : ""}</div></div>
    <footer><button class="btn ${p.status === "suspended" ? "g" : "red"}" id="psus" style="margin-right:auto">${p.status === "suspended" ? t("reactivate") : t("suspend")}</button><button class="btn g" id="pexp">${t("exportdata")}</button><button class="btn g" id="ppaid">${t("markpaid")}</button><button class="btn" id="psave">${t("save")}</button></footer>`, d => {
    const read = () => ({ plan: $("#pp", d).value, price: +$("#ppr", d).value || 0, cur: $("#pcu", d).value, status: $("#pst", d).value, due: $("#pdu", d).value, note: $("#pno", d).value.trim(), paid: p.paid || [] });
    const save = j => adminRun(() => { o.plan = { id, ...j }; AD.alog.unshift({ id: uid("a"), t: Date.now(), by: AD.me, act: "plan", d: `${o.name} · ${j.plan} · ${j.price} ${j.cur} · ${j.status}` }); }, "PUT", "/admin/plan/" + id, { json: j }).then(() => { closeDrawer(); toast(`${o.name} · ${t("saved")}`); rerender(); }, () => {});
    $("#dx", d).onclick = closeDrawer; $("#psave", d).onclick = () => save(read());
    $("#padd", d).onclick = () => newUserDrawer(id); d.querySelectorAll("[data-u]").forEach(x => x.onclick = () => userDrawer(x.dataset.u));
    $("#ppaid", d).onclick = () => { const j = read(), base = j.due && j.due > ds(new Date()) ? new Date(j.due) : new Date(); base.setMonth(base.getMonth() + 1); save({ ...j, status: "active", due: ds(base), paid: [...j.paid, { t: Date.now(), amount: j.price }] }); };
    $("#psus", d).onclick = () => { if (!confirm(t("sure"))) return; save({ ...read(), status: p.status === "suspended" ? "active" : "suspended" }); };
    $("#pexp", d).onclick = async () => { if (!CLOUD) return toast(t("localmode"), "var(--amber)"); try { const data = await api("/admin/export/" + id); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" })); a.download = `ghostdesk-${o.name.replace(/\W+/g, "-")}-${ds(new Date())}.json`; a.click(); } catch (x) { toast(errMsg(x), "var(--red)"); } };
  });
}
let asF = "open";
VIEWS.a_support = aview(() => {
  $("#topR").innerHTML = `<div class="seg" id="asf">${["open", "answered", "closed"].map(k => `<button data-k="${k}" class="${k === asF ? "on" : ""}">${t("t_" + k)} · ${AD.tickets.filter(x => x.status === k).length}</button>`).join("")}</div>`;
  $("#view").innerHTML = `<div class="card"><div class="scroll"><table class="tbl"><thead><tr><th>${t("subject")}</th><th>${t("a_clients")}</th><th>${t("name")}</th><th>${t("time")}</th><th>${t("status")}</th></tr></thead><tbody>
    ${AD.tickets.filter(k => k.status === asF).map(k => `<tr class="click" data-k="${esc(k.id)}"><td><b>${esc(k.subject)}</b><br><small style="color:var(--mute);white-space:normal">${esc(k.msgs[k.msgs.length - 1].body.slice(0, 90))}</small></td><td>${esc(k.orgName)}</td><td style="color:var(--mute)">${esc(k.by)}</td><td style="color:var(--mute)">${ago(k.msgs[k.msgs.length - 1].t)}</td><td><span class="tag ${k.status === "open" ? "warn" : k.status === "answered" ? "ok" : "mutet"}">${t("t_" + k.status)}</span></td></tr>`).join("") || `<tr><td colspan="5" class="empty">—</td></tr>`}</tbody></table></div></div>`;
  $("#asf").onclick = e => { const b = e.target.closest("button"); if (!b) return; asF = b.dataset.k; rerender(); };
  $("#view tbody").onclick = e => { const r = e.target.closest("[data-k]"); if (r) ticketDrawer(AD.tickets.find(x => x.id === r.dataset.k), true); };
});
function thread(k) { return `<div class="thread">${k.msgs.map(m => `<div class="msg ${m.admin ? "me" : ""}"><small>${esc(m.by)} · ${new Date(m.t).toLocaleString(loc(), { dateStyle: "short", timeStyle: "short" })}</small><p>${esc(m.body)}</p></div>`).join("")}</div>`; }
function ticketDrawer(k, admin) {
  if (!k) return;
  openDrawer(`<header><h3>${esc(k.subject)}</h3><button class="btn g sm" style="margin-left:auto" id="dx">${XI}</button></header><div class="body"><p class="note">${esc(k.orgName || "")} · ${esc(k.by)}${admin ? ` · <a class="lnk" href="mailto:${esc(k.email)}">${esc(k.email)}</a>` : ""}</p>${thread(k)}
    <label class="f">${t("reply")}<textarea class="in" id="tr" rows="4" maxlength="3000"></textarea></label></div>
    <footer>${admin ? `<select class="in" id="tst" style="width:auto;margin-right:auto">${["open", "answered", "closed"].map(s => `<option value="${s}" ${s === (k.status === "open" ? "answered" : k.status) ? "selected" : ""}>${t("t_" + s)}</option>`).join("")}</select>` : ""}<button class="btn g" id="tc">${t("cancel")}</button><button class="btn" id="ts">${t("send")}</button></footer>`, d => {
    $("#dx", d).onclick = $("#tc", d).onclick = closeDrawer;
    $("#ts", d).onclick = async () => { const body = $("#tr", d).value.trim(), status = admin ? $("#tst", d).value : "open"; if (!body && !admin) return;
      if (admin) adminRun(() => { if (body) k.msgs.push({ by: "Ghostdesk support", admin: true, body, t: Date.now() }); k.status = status; }, "POST", "/admin/ticket/" + k.id, { body, status }).then(() => { closeDrawer(); toast(t("saved")); rerender(); }, () => {});
      else { if (!CLOUD) { k.msgs.push({ by: who(), admin: false, body, t: Date.now() }); k.status = "open"; closeDrawer(); rerender(); return; } try { await api("/support/reply/" + k.id, "POST", { body }); closeDrawer(); toast(t("saved")); rerender(); } catch (x) { toast(errMsg(x), "var(--red)"); } } };
  });
}
VIEWS.a_ann = aview(() => {
  $("#topR").innerHTML = `<button class="btn" id="nann">${t("newann")}</button>`;
  $("#view").innerHTML = `<div class="grid" style="max-width:860px">${AD.anns.map(a => `<div class="card annrow" data-id="${esc(a.id)}"><div class="ann ${a.level}" style="margin:0"><b>${esc(a.title)}</b><span>${esc(a.body)}</span></div>
    <div class="ch" style="margin:10px 0 0"><span class="tag ${a.active ? "ok" : "mutet"}">${a.active ? t("shown") : t("hidden_")}</span><span class="note">${new Date(a.t).toLocaleDateString(loc())}</span><div class="r"><button class="btn sm g" data-a="tog">${a.active ? t("deactivate") : t("activate")}</button><button class="btn sm g" data-a="edit">${t("edit")}</button><button class="btn sm red" data-a="del" aria-label="${t("del")}">${XI}</button></div></div></div>`).join("") || `<div class="card"><p class="empty">—</p></div>`}</div>`;
  const edit = a => dlg(`<h3>${a ? esc(a.title) : t("newann")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("ann_title")}<input class="in" id="at" maxlength="120" value="${esc(a?.title || "")}"></label><label class="f">${t("ann_body")}<textarea class="in" id="ab" rows="3" maxlength="600">${esc(a?.body || "")}</textarea></label>
    <div class="fr"><label class="f">${t("level")}<select class="in" id="al">${["info", "warn", "ok"].map(l => `<option value="${l}" ${l === (a?.level || "info") ? "selected" : ""}>${t("l_" + l)}</option>`).join("")}</select></label><label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:18px"><input type="checkbox" id="aa" ${!a || a.active ? "checked" : ""}> ${t("shown")}</label></div></div>
    <div class="row"><button class="btn g" id="ax">${t("cancel")}</button><button class="btn" id="aok">${t("save")}</button></div>`, d => {
    $("#ax", d).onclick = () => d.close();
    $("#aok", d).onclick = () => { const j = { title: $("#at", d).value.trim(), body: $("#ab", d).value.trim(), level: $("#al", d).value, active: $("#aa", d).checked, t: a?.t || Date.now() }, id = a?.id || uid("an"); if (!j.title) return toast(t("required"), "var(--red)");
      adminRun(() => { const i = AD.anns.findIndex(x => x.id === id); i >= 0 ? AD.anns[i] = { id, ...j } : AD.anns.unshift({ id, ...j }); if (!CLOUD) ANNS = AD.anns.filter(x => x.active); }, "PUT", "/admin/ann/" + id, { json: j }).then(() => { d.close(); toast(t("saved")); rerender(); }, () => {}); };
  });
  $("#nann").onclick = () => edit(null);
  $("#view").onclick = e => { const b = e.target.closest("[data-a]"); if (!b) return; const a = AD.anns.find(x => x.id === b.closest(".annrow").dataset.id);
    if (b.dataset.a === "edit") return edit(a);
    if (b.dataset.a === "tog") { const j = { ...a, active: !a.active }; delete j.id; return adminRun(() => { a.active = !a.active; }, "PUT", "/admin/ann/" + a.id, { json: j }).then(rerender, () => {}); }
    if (b.dataset.a === "del" && confirm(t("sure"))) adminRun(() => { AD.anns = AD.anns.filter(x => x !== a); }, "DELETE", "/admin/ann/" + a.id).then(rerender, () => {}); };
});
VIEWS.a_mod = aview(() => {
  const F = aflags();
  $("#view").innerHTML = `<div class="grid g4">${["new", "refunds", "idle", "overdue"].map(k => kpi(t("f_" + k), fmt(F.filter(f => f.k === k).length))).join("")}</div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("a_clients")}</th><th>${t("reason")}</th><th>${t("owner_c")}</th><th>${t("lastact")}</th><th></th></tr></thead><tbody>
    ${F.map(f => `<tr><td><b>${esc(f.o.name)}</b></td><td><span class="tag ${f.c}">${t("f_" + f.k)}${f.v ? " · " + f.v : ""}</span></td><td style="color:var(--mute)">${esc(f.o.owner?.email || "")}</td><td style="color:var(--mute)">${ago(f.o.last)}</td><td><button class="btn sm g" data-o="${esc(f.o.id)}">${t("open_c")}</button></td></tr>`).join("") || `<tr><td colspan="5" class="empty">${t("allgood")}</td></tr>`}</tbody></table></div></div>`;
  $("#view").onclick = e => { const b = e.target.closest("[data-o]"); if (b) clientDrawer(b.dataset.o); };
});
VIEWS.a_fin = aview(() => {
  const o30 = AD.orgs.reduce((a, o) => a + o.orders30, 0), od = AD.orgs.filter(o => o.plan?.status === "overdue");
  $("#view").innerHTML = `<div class="grid g4">${kpi(t("gmv") + " · " + t("d30"), byCur(AD.orgs.map(o => [o.rev30, o.cur])))}${kpi(t("orders") + " · " + t("d30"), fmt(o30))}${kpi(t("mrr"), mrrOf(), `${t("arr")}: ${byCur(AD.orgs.filter(o => o.plan && ["active", "overdue"].includes(o.plan.status)).map(o => [o.plan.price * 12, o.plan.cur]))}`)}${kpi(t("s_overdue"), byCur(od.map(o => [o.plan.price, o.plan.cur])), `${od.length} ${t("a_clients").toLowerCase()}`, od.length ? "var(--red)" : "")}</div>
    <div class="card mt"><div class="ch"><h3>${t("orders")} · ${t("byday")}</h3></div><div id="afc"></div></div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("a_clients")}</th><th class="n">${t("orders")}</th><th class="n">${t("revenue")}</th><th class="n">${t("avgcheck")}</th><th class="n">${t("refunds")}</th><th class="n">${t("plan")}</th></tr></thead><tbody>
    ${AD.orgs.slice().sort((a, b) => b.rev30 - a.rev30).map(o => `<tr class="click" data-o="${esc(o.id)}"><td><b>${esc(o.name)}</b></td><td class="n num">${fmt(o.orders30)}</td><td class="n num">${curFmt(o.rev30, o.cur)}</td><td class="n num">${o.orders30 ? curFmt(o.rev30 / o.orders30, o.cur, 2) : "–"}</td><td class="n num">${fmt(o.refunds30)}</td><td class="n num">${o.plan ? curFmt(o.plan.price, o.plan.cur) : "–"}</td></tr>`).join("")}</tbody></table></div></div>`;
  bars($("#afc"), AD.daily.map(d => d.d), AD.daily.map(d => d.n), "#4fd1c5");
  $("#view").onclick = e => { const r = e.target.closest("[data-o]"); if (r) clientDrawer(r.dataset.o); };
});
VIEWS.a_bill = aview(() => {
  const P = AD.orgs.map(o => ({ o, p: o.plan || { plan: "trial", price: 0, cur: "EUR", status: "trial", due: "", paid: [] } }));
  $("#view").innerHTML = `<div class="grid g4">${kpi(t("mrr"), mrrOf())}${kpi(t("s_trial"), fmt(P.filter(x => x.p.status === "trial").length))}${kpi(t("s_overdue"), fmt(P.filter(x => x.p.status === "overdue").length), "", "var(--red)")}${kpi(t("due") + " · 7 " + t("days"), fmt(P.filter(x => x.p.due && x.p.due <= ds(addDays(new Date(), 7)) && x.p.status !== "trial").length))}</div>
    <div class="card mt"><div class="scroll"><table class="tbl"><thead><tr><th>${t("a_clients")}</th><th>${t("plan")}</th><th class="n">${t("price")}</th><th>${t("status")}</th><th>${t("due")}</th><th>${L("ბოლო გადახდა", "Last payment", "Dernier paiement")}</th><th></th></tr></thead><tbody>
    ${P.sort((a, b) => (a.p.due || "9") .localeCompare(b.p.due || "9")).map(({ o, p }) => `<tr data-o="${esc(o.id)}"><td><b>${esc(o.name)}</b></td><td>${t("p_" + p.plan)}</td><td class="n num">${curFmt(p.price, p.cur)}</td><td>${sTag(p.status)}</td><td class="num ${p.status === "overdue" ? "bad-t" : ""}">${p.due || "–"}</td><td style="color:var(--mute)">${p.paid?.length ? new Date(p.paid[p.paid.length - 1].t).toLocaleDateString(loc()) : "–"}</td><td><button class="btn sm g" data-o="${esc(o.id)}">${t("open_c")}</button></td></tr>`).join("")}</tbody></table></div>
    <p class="note" style="margin-top:10px">${L("გადახდები ჯერ ხელით აღირიცხება. ბარათის მონაცემები აქ არ ინახება. Stripe-ის დაკავშირება შესაძლებელია ინტეგრაციებიდან.", "Payments are recorded by hand for now. No card data is stored here. Stripe can be connected from Integrations.", "Les paiements sont saisis à la main pour l'instant. Aucune donnée de carte n'est stockée ici. Stripe peut être connecté depuis Intégrations.")}</p></div>`;
  $("#view").onclick = e => { const b = e.target.closest("button[data-o]"); if (b) clientDrawer(b.dataset.o); };
});
VIEWS.a_log = aview(() => {
  $("#view").innerHTML = `<div class="card"><div class="scroll"><table class="tbl"><thead><tr><th>${t("time")}</th><th>${t("name")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>
    ${AD.alog.map(l => `<tr><td class="num" style="color:var(--mute)">${new Date(l.t).toLocaleString(loc(), { dateStyle: "short", timeStyle: "short" })}</td><td>${esc(l.by)}</td><td><span class="tag vio">${esc(l.act)}</span></td><td style="white-space:normal">${esc(l.d)}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">—</td></tr>`}</tbody></table></div></div>`;
});
VIEWS.a_int = aview(() => {
  const I = AD.integrations, card = (k, on, extra = "") => `<div class="card icard"><div class="ich"><span class="iic">${ico(k.startsWith("i_hooks") ? "a_int" : k === "i_stripe" ? "a_bill" : k === "i_d1" ? "a_sys" : k === "i_logs" ? "a_log" : k === "i_tg" || k === "i_resend" || k === "i_cfmail" || k === "i_cron" ? "a_support" : "a_over")}</span><div><b>${t(k)}</b><small>${t(k + "_d")}</small></div></div><span class="tag ${on === 1 ? "ok" : on === 2 ? "info" : "mutet"}">${on === 1 ? t("connected") : on === 2 ? t("ready") : t("off_")}</span>${extra}</div>`;
  $("#view").innerHTML = `<div class="igrid">${card("i_workers", 1)}${card("i_d1", I.d1 ? 1 : 0)}${card("i_resend", I.resend ? 1 : 0)}${card("i_cfmail", I.email ? 1 : 0)}${card("i_logs", 1)}${card("i_cron", I.cron ? 1 : 0)}${card("i_hooks", 1)}${card("i_health", 1, `<code class="code1">${esc(API)}/health</code>`)}${card("i_vercel", 1)}${card("i_gh", 1)}${card("i_stripe", 2)}${card("i_tg", 2)}</div>`;
});
VIEWS.a_sys = aview(() => {
  const C = AD.counts;
  $("#topR").innerHTML = `<button class="btn g" id="hc">${t("healthcheck")}</button>`;
  $("#view").innerHTML = `<div class="grid g4">${kpi(t("orders"), fmt(C.orders))}${kpi(t("users_n"), fmt(C.users))}${kpi(t("sessions"), fmt(C.sessions))}${kpi("API", `<span id="hcv">${CLOUD ? "…" : "demo"}</span>`)}</div>
    <div class="grid g2 mt"><div class="card"><div class="scroll"><table class="tbl"><thead><tr><th>${t("table_")}</th><th class="n">${t("rows")}</th></tr></thead><tbody>${Object.entries(C).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="n num">${fmt(v)}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="card"><h3>Ghostdesk</h3><p class="note" style="margin-top:8px">API · <code class="code1">${esc(API)}</code></p><p class="note" style="margin-top:6px">D1 · ghostdesk · WEUR</p><p class="note" style="margin-top:6px">${t("limits")}</p></div></div>`;
  const hc = async () => { if (!CLOUD) return; const t0 = performance.now(); try { const r = await fetch(API + "/health").then(x => x.json()); $("#hcv").textContent = `${r.ok ? "OK" : "!"} · ${Math.round(performance.now() - t0)} ms · ${r.version}`; } catch (_) { $("#hcv").textContent = t("offline"); } };
  $("#hc").onclick = hc; hc();
});

/* ---- restaurant side: integrations + support (Settings) ---- */
function settingsExtras() {
  if (role !== "owner") return;
  $("#view").insertAdjacentHTML("beforeend", `<div class="grid g2 mt"><div class="card"><div class="ch"><div><h3>${t("integrations")}</h3><p class="sub">${t("hooks_note")}</p></div></div>
    <label class="tog"><input type="checkbox" id="dg" ${S.cfg.digest ? "checked" : ""}><span><b>${t("digest")}</b><small>${t("digest_d")}</small></span></label>
    <div id="hl" style="margin-top:12px;display:flex;flex-direction:column;gap:8px"></div><button class="btn g" id="nh" style="margin-top:10px">${t("newhook")}</button></div>
    <div class="card"><div class="ch"><div><h3>${t("support")}</h3><p class="sub">${t("support_d")}</p></div><button class="r btn sm" id="nt">${t("newticket")}</button></div><div id="tl"><p class="empty">${t("loading")}</p></div></div></div>`);
  const drawHooks = () => { $("#hl").innerHTML = (S.hooks || []).map(h => `<div class="hook" data-id="${esc(h.id)}"><div style="min-width:0;flex:1"><b>${esc(h.name || new URL(h.url).hostname)}</b><small>${esc(new URL(h.url).hostname)} · ${h.events.map(e => t("ev_" + e)).join(", ") || "–"}</small></div><button class="btn sm g" data-a="test">${t("test")}</button><button class="btn sm red" data-a="del" aria-label="${t("del")}">${XI}</button></div>`).join("") || `<p class="note">—</p>`; };
  drawHooks();
  $("#dg").onchange = e => { const cfg = { ...S.cfg, digest: e.target.checked, lang: LANG }; run(() => { S.cfg.digest = cfg.digest; }, "PUT", "/cfg", { cfg }).then(() => toast(t("saved")), () => { e.target.checked = !e.target.checked; }); };
  $("#nh").onclick = () => dlg(`<h3>${t("newhook").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("hook_name")}<input class="in" id="hn" maxlength="60" placeholder="Slack #kitchen"></label><label class="f">${t("hook_url")}<input class="in" id="hu" type="url" placeholder="https://hooks.slack.com/services/…"></label>
    <div><p class="note" style="margin-bottom:6px">${t("events")}</p><div class="evs">${HEV.map(e => `<label><input type="checkbox" value="${e}" ${e !== "support" ? "checked" : ""}> ${t("ev_" + e)}</label>`).join("")}</div></div></div>
    <div class="row"><button class="btn g" id="hx">${t("cancel")}</button><button class="btn" id="hok">${t("save")}</button></div>`, d => {
    $("#hx", d).onclick = () => d.close();
    $("#hok", d).onclick = () => { const url = $("#hu", d).value.trim(); if (!/^https:\/\/[^\s/$.?#].[^\s]*$/i.test(url)) return toast(t("e_url"), "var(--red)");
      const h = { id: uid("h"), name: $("#hn", d).value.trim(), url, events: $$(".evs input:checked", d).map(i => i.value), active: true };
      run(() => { (S.hooks ||= []).push({ ...h, secret: "" }); }, "PUT", "/ent/hook/" + h.id, { json: h }).then(() => { d.close(); toast(t("saved")); drawHooks(); }, () => {}); };
  });
  $("#hl").onclick = async e => { const b = e.target.closest("[data-a]"); if (!b) return; const id = b.closest(".hook").dataset.id;
    if (b.dataset.a === "del") { if (!confirm(t("sure"))) return; return run(() => { S.hooks = S.hooks.filter(x => x.id !== id); }, "DELETE", "/ent/hook/" + id).then(drawHooks, () => {}); }
    if (!CLOUD) return toast(t("localmode"), "var(--amber)");
    try { const r = await api("/hooks/test/" + id, "POST"); toast(`${t("test")}: ${r.status >= 200 && r.status < 300 ? t("sent_ok") : t("sent_bad")} (${r.status || "–"})`, r.status >= 200 && r.status < 300 ? "var(--green)" : "var(--red)"); } catch (x) { toast(errMsg(x), "var(--red)"); } };
  const DEMO_T = [{ id: "dt1", subject: L("როგორ დავამატო მეორე სალარო?", "How do I add a second till?", "Comment ajouter une deuxième caisse ?"), status: "answered", t: Date.now() - 864e5, by: who(), msgs: [{ by: who(), admin: false, body: L("პარასკევს მეორე დახლს ვხსნით.", "We open a second counter on Friday.", "Nous ouvrons un deuxième comptoir vendredi."), t: Date.now() - 864e5 }, { by: "Ghostdesk support", admin: true, body: L("უბრალოდ შედით იმავე ანგარიშით მეორე ტაბლეტიდან — ორივე ერთად იმუშავებს.", "Just sign in on the second tablet: both tills work at the same time and share stock.", "Connectez-vous simplement sur la deuxième tablette : les deux caisses fonctionnent en même temps."), t: Date.now() - 80e6 }] }];
  const drawT = list => { $("#tl").innerHTML = list.map(k => `<div class="li2 click" data-k="${esc(k.id)}"><b>${esc(k.subject)}</b><small><span class="tag ${k.status === "open" ? "warn" : k.status === "answered" ? "ok" : "mutet"}">${t("t_" + k.status)}</span> · ${ago(k.msgs[k.msgs.length - 1].t)}</small></div>`).join("") || `<p class="note">${t("noticket")}</p>`;
    $("#tl").onclick = e => { const r = e.target.closest("[data-k]"); if (r) ticketDrawer(list.find(x => x.id === r.dataset.k), false); }; };
  let list = []; if (CLOUD) api("/support").then(r => drawT(list = r.tickets), () => drawT([])); else drawT(list = DEMO_T);
  $("#nt").onclick = () => dlg(`<h3>${t("newticket").replace("+ ", "")}</h3><div style="display:flex;flex-direction:column;gap:10px"><label class="f">${t("subject")}<input class="in" id="ns" maxlength="120"></label><label class="f">${t("message")}<textarea class="in" id="nb" rows="5" maxlength="3000"></textarea></label></div>
    <div class="row"><button class="btn g" id="nx">${t("cancel")}</button><button class="btn" id="nok">${t("send")}</button></div>`, d => {
    $("#nx", d).onclick = () => d.close();
    $("#nok", d).onclick = async () => { const subject = $("#ns", d).value.trim(), body = $("#nb", d).value.trim(); if (!subject || !body) return toast(t("required"), "var(--red)");
      if (!CLOUD) { list.unshift({ id: uid("dt"), subject, status: "open", t: Date.now(), by: who(), msgs: [{ by: who(), admin: false, body, t: Date.now() }] }); d.close(); drawT(list); return toast(t("saved")); }
      try { const r = await api("/support", "POST", { subject, body }); list.unshift(r.ticket); d.close(); drawT(list); toast(t("saved")); } catch (x) { toast(errMsg(x), "var(--red)"); } };
  });
}

/* ---- client error reports (production only) ---- */
let errN = 0;
addEventListener("error", e => { if (location.hostname !== "midnightghost.shop" || errN++ >= 5) return; try { fetch(API + "/client-error", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: String(e.message || "").slice(0, 300), src: String(e.filename || "").slice(0, 200), line: e.lineno || 0, page }) }); } catch (_) {} });
addEventListener("unhandledrejection", e => { if (location.hostname !== "midnightghost.shop" || errN++ >= 5) return; const m = String(e.reason && (e.reason.stack || e.reason.message) || e.reason || ""); if (/net|auth|forbidden/.test(m)) return; try { fetch(API + "/client-error", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: m.slice(0, 300), page }) }); } catch (_) {} });

/* ============ boot ============ */
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register(location.pathname.startsWith("/console") ? "/console/sw.js" : "/sw.js", { scope: location.pathname.startsWith("/console") ? "/console/" : "/" }).catch(() => {});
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
  if (localStorage.getItem(MODEK) === "demo") { load(); ANNS = demoAnns(); go(location.hash.slice(1) || (role === "cashier" ? "pos" : "dash")); return; }
  showAuth(new URLSearchParams(location.search).has("signup") ? "signup" : "login");
})();
