/* English wording for the screens (owner's note 3, 27 Nov 2026). The cashier screens are complete;
   other pages fall back to word-by-word, and printed invoices and ZATCA files stay Arabic. */
'use strict';
I18N.add({
  // shell, window, navigation
  'نظام الصالون': 'Salon System', 'تصغير': 'Minimise', 'تكبير': 'Maximise', 'إغلاق': 'Close', 'الأوامر': 'Commands', 'المستكشف': 'Explorer',
  'تبديل المستخدم': 'Switch user', 'مساعدة': 'Help', 'المساعدة': 'Help', 'العربية': 'Arabic', 'عربي': 'عربي',
  'الرئيسية': 'Home', 'لوحة المعلومات': 'Dashboard', 'نقطة البيع': 'Point of sale', 'نقطة البيع (F2)': 'Point of sale (F2)', 'البيع': 'Sale',
  'الفواتير': 'Invoices', 'المالية': 'Finance', 'الصندوق': 'Cash box', 'الكاش في المحل': 'Cash in shop', 'التقارير': 'Reports', 'الإدارة': 'Management',
  'الطابور': 'Queue', 'الطابور والنداء': 'Queue & calls', 'الحضور': 'Attendance', 'الحضور والانصراف': 'Attendance', 'المصروفات': 'Expenses',
  'الخدمات والأسعار': 'Services & prices', 'طلبات الاعتماد': 'Approvals', 'الاعتماد': 'Approval', 'النظام': 'System', 'الإعدادات': 'Settings',
  'الإعدادات والتحديث': 'Settings & updates', 'المستخدمون': 'Users', 'المستخدمون والسجل': 'Users & log', 'الصلاحيات': 'Permissions',
  'الموظفات والوثائق والإجازات': 'Staff, documents & leave', 'الموظفات': 'Staff', 'الرواتب': 'Payroll', 'مسير الرواتب': 'Payroll', 'السلف': 'Advances',
  'أرصدة الهدايا': 'Gift balances', 'الهدايا': 'Gifts', 'العروض': 'Offers', 'المنتجات والمشتريات': 'Products & purchases', 'المنتجات': 'Products',
  'التنبيهات': 'Alerts', 'الفوترة الإلكترونية': 'E-invoicing', 'التقرير اليومي': 'Daily report', 'التقرير الشهري': 'Monthly report',
  'الدخل الشهري': 'Monthly income', 'الربح والخسارة': 'Profit & loss', 'تقرير الضريبة': 'VAT report', 'تقارير المبيعات': 'Sales reports',
  'تحليل الأداء': 'Performance', 'سندات القبض والصرف': 'Receipts & payments', 'الخصومات والمصروفات': 'Deductions & expenses',
  'دخل البنات والنسبة': 'Staff income & commission', 'رواتب البنك والكاش': 'Bank & cash salaries', 'الخدمات والمخزون': 'Services & stock',
  'الفرع الرئيسي': 'Main branch', 'المظهر': 'Theme', 'داكن': 'Dark', 'فاتح': 'Light', 'الجلسة': 'Session', 'الإصدار': 'Version',
  'بيانات تجريبية: الأسماء والأرقام وهمية للعرض فقط.': 'Demo data: names and numbers are made up for display only.',
  'متصل بالجهاز الرئيسي': 'Connected to the main device', 'جهاز فرعي متصل بالجهاز الرئيسي': 'Second device, connected to the main device',
  'الجهاز الرئيسي': 'Main device', 'جهاز': 'Device', 'جاهز': 'Ready', 'إعادة التشغيل': 'Restart', 'تنزيل التحديث': 'Download update',

  // login, new PIN, lock
  'تسجيل الدخول': 'Sign in', 'دخول': 'Sign in', 'اكتب الرمز السري': 'Type your PIN', 'الرمز السري': 'PIN', 'الرمز السري غير صحيح': 'Wrong PIN',
  'اختر رمزاً سرياً جديداً': 'Choose a new PIN', 'الرمز الجديد': 'New PIN', 'أعد كتابته': 'Type it again', 'حفظ الرمز': 'Save PIN',
  'الرمزان غير متطابقين': 'The two PINs differ', 'حُفظ الرمز الجديد': 'New PIN saved', 'مسح': 'Clear', 'رجوع': 'Back',
  'الشاشة مقفلة': 'Screen locked', 'اكتب رمزك السري للمتابعة': 'type your PIN to continue', 'يجب تسجيل الدخول أولاً': 'Please sign in first',
  'نقطة البيع والفوترة الإلكترونية والموارد البشرية': 'Point of sale, e-invoicing and HR',
  'دخلتَ برمزك القديم من 4 أرقام. لحماية حسابك أصبح الرمز السري 6 أرقام، فاختر رمزاً جديداً لا يتكرر ولا يتسلسل (مثل 111111 أو 123456). بعدها تدخل بالرمز الجديد دائماً.':
    'You signed in with your old 4-digit PIN. PINs are now 6 digits: choose a new one that is not repeated or in sequence (like 111111 or 123456). From then on use the new PIN.',
  'المالك': 'Owner', 'المدير': 'Manager', 'الكاشير': 'Cashier',

  // first run and devices
  'إعداد هذا الجهاز': 'Set up this computer', 'اختر مرة واحدة فقط. يمكن تغييرها لاحقاً من الإعدادات.': 'Choose once. You can change it later in Settings.',
  'جهاز فرعي (المدير أو كاشير ثانٍ)': 'Second device (manager or second cashier)', 'يعمل على بيانات الجهاز الرئيسي في المحل نفسها، عبر شبكة المحل.': "Works on the main device's data, over the shop network.",
  'الجهاز الرئيسي (جديد)': 'Main device (new)', 'تُحفظ البيانات على هذا الجهاز، ويبدأ ببيانات تجريبية.': 'Data is kept on this computer; it starts with demo data.',
  'استعادة من نسخة احتياطية': 'Restore from a backup', 'ملف salon-backup.db من جهاز سابق: يصبح هذا الجهاز هو الرئيسي ببياناته.': 'A salon-backup.db file from an earlier computer: this one becomes the main device with that data.',
  'الربط بالجهاز الرئيسي': 'Connect to the main device', 'رمز الربط': 'Pairing code', 'ربط': 'Connect', 'بحث مرة أخرى': 'Search again', 'كتابة العنوان': 'Type the address',
  'جارٍ البحث عن الجهاز الرئيسي في شبكة المحل': 'Looking for the main device on the shop network', 'جارٍ الربط': 'Connecting',
  'اختر الجهاز الرئيسي أو اكتب عنوانه': 'Choose the main device or type its address', 'رمز الربط 6 أرقام': 'The pairing code is 6 digits',
  'تم الربط. يُعاد تشغيل البرنامج': 'Connected. Restarting the program',
  'لم يُعثر على جهاز رئيسي تلقائياً. اكتب عنوانه كما يظهر في إعداداته.': 'No main device found automatically. Type its address as shown in its settings.',
  'اختر الجهاز الرئيسي هنا، واكتب رمز الربط المكوّن من 6 أرقام.': 'Choose the main device here and type the 6-digit pairing code.',
  'على الجهاز الرئيسي: النظام ← الإعدادات ← «الأجهزة»، فعّل «السماح بجهاز آخر» ثم اضغط «رمز ربط جديد».': 'On the main device: System → Settings → «Devices», turn on «Allow another device», then press «New pairing code».',
  'سيحفظ هذا الجهاز بيانات المحل ويبدأ ببيانات تجريبية. إذا كان في المحل جهاز رئيسي يعمل فاختر «جهاز فرعي» بدلاً من ذلك.': 'This computer will keep the shop data and start with demo data. If the shop already has a main device, choose «Second device» instead.',
  'انقطع الاتصال بالجهاز الرئيسي. يعاد الاتصال تلقائياً كل ثوانٍ.': 'Lost the link to the main device. Reconnecting automatically every few seconds.',
  'عاد الاتصال بالجهاز الرئيسي': 'Main device connected again', 'ربط من جديد': 'Pair again',
  'تعذّر الاتصال بالجهاز الرئيسي. تأكدي أنه مشغّل والبرنامج مفتوح عليه، وأن الجهازين على نفس الشبكة.': 'Cannot reach the main device. Make sure it is on with the program open, and both computers are on the same network.',
  'سيُلغى ربط هذا الجهاز بالجهاز الرئيسي ويعود لشاشة الإعداد. البيانات على الجهاز الرئيسي لا تتأثر.': 'This computer will be unlinked from the main device and go back to setup. Data on the main device is not affected.',
  'الأجهزة': 'Devices', 'جهاز الكاشير وجهاز المدير على نفس البيانات': "Cashier's and manager's computers on the same data",
  'السماح بجهاز آخر على شبكة المحل': 'Allow another device on the shop network', 'رمز ربط جديد': 'New pairing code', 'إلغاء الربط': 'Unpair', 'لن يستطيع هذا الجهاز الدخول حتى يُربط من جديد برمز جديد.': 'This device will not get in again until it is paired with a new code.',
  'رمز الربط (صالح 10 دقائق، مرة واحدة)': 'Pairing code (valid 10 minutes, once)', 'فصل هذا الجهاز': 'Disconnect this computer', 'متصل': 'Connected', 'غير متصل': 'Offline',
  'تاريخ الربط': 'Paired on', 'آخر اتصال': 'Last seen', 'هذه العملية للمالك فقط': 'Only the owner can do this',

  // sale screen
  'اختاري الخدمة ثم الكوافيرة، واكتبي اسم العميلة، ثم أصدري الفاتورة.': "Pick the service, then the stylist, type the customer's name, then issue the invoice.",
  'تفريغ': 'Clear', 'الكل': 'All', 'شعر': 'Hair', 'صبغة': 'Colour', 'مكياج': 'Make-up', 'أظافر': 'Nails', 'بشرة': 'Skin', 'أخرى': 'Other', 'منتجات': 'Products',
  'الكوافيرات الآن': 'Stylists now', 'متاحة': 'free', 'متاحة الآن': 'free now', 'غائبة': 'absent', 'غائبة اليوم': 'absent today', 'أمامها': 'ahead', 'انتظار': 'wait',
  'اليوم': 'Today', 'انتهت': 'Done', 'د': 'min', 'من': 'from', 'إلى': 'to', 'إلى ~': 'to ~', 'رقمها التالي': 'her next number',
  'فاتورة جديدة': 'New invoice', 'بند': 'item', 'بنود': 'items', 'آخر فاتورة': 'Last invoice', 'اسم العميلة': "Customer's name", 'الجوال': 'Mobile', 'اختياري': 'optional',
  'اضغطي على خدمة لإضافتها': 'Tap a service to add it', 'الكوافيرة': 'Stylist', 'الكوافيرة:': 'Stylist:', 'منتج': 'Product', 'حذف': 'Remove',
  'بدون عرض': 'No offer', 'خدمة في البيت': 'Home service', 'زيادة حسب الخدمة': 'surcharge per service', '، والحد الأدنى': ', minimum', 'رسوم': 'fee',
  'زيادة الخدمة في البيت': 'Home service surcharge', 'المجموع': 'Subtotal', 'خصم': 'Discount', 'خصم:': 'Discount:', 'قبل الضريبة': 'Before VAT', 'الضريبة': 'VAT',
  'كاش': 'Cash', 'شبكة': 'Card', 'تحويل': 'Transfer', 'هدية': 'Gift', 'تقسيم': 'Split', 'جهة الهدية': 'Gift account', 'اختاري الجهة': 'Choose the account',
  'الرصيد': 'balance', 'إصدار وطباعة': 'Issue & print', 'نسخ': 'copies', 'أُضيفت الخدمة': 'Service added',
  'اختاري الخيارات لمعرفة السعر': 'Choose the options to see the price', 'اضغطي اسم الكوافيرة لإضافة الخدمة': "Tap the stylist's name to add the service",
  'الطول': 'Length', 'اللون': 'Colour', 'الكثافة': 'Density', 'نوع الشعر': 'Hair type', 'النوع': 'Type',
  'طويل': 'long', 'وسط': 'medium', 'قصير': 'short', 'لون واحد': 'one colour', 'مزج ألوان': 'colour blend', 'كثيف': 'thick', 'عادي': 'normal', 'خشن': 'coarse', 'ناعم': 'fine',
  'كامل ثقيل': 'full heavy', 'كامل خفيف': 'full light', 'مكياج عيون': 'eye make-up', 'في البيت': 'at home',
  'اكتبي اسم العميلة': "Type the customer's name", 'رقم الجوال يبدأ بـ 05 ويتكون من 10 أرقام': 'Mobile numbers start with 05 and have 10 digits',
  'اختاري جهة الهدية': 'Choose the gift account', 'لا يوجد شيء في هذا القسم': 'Nothing in this section',
  'فاتورة': 'Invoice', 'إشعار دائن': 'Credit note', 'إشعار دائن (مرتجع)': 'Credit note (refund)', 'طباعة': 'Print', 'نسخة واحدة': 'One copy', 'ملف XML': 'XML file',
  'الإرسال للهيئة:': 'Sent to ZATCA:', 'أُرسلت': 'sent', 'بانتظار الإرسال حتى يتم ربط الجهاز ببوابة فاتورة': 'waiting until the device is linked to the Fatoora portal',
  'بانتظار الإرسال للهيئة': 'Waiting to send to ZATCA', 'أُرسلت للهيئة': 'Sent to ZATCA', 'مرتجعة': 'Refunded', 'رقم النداء': 'Call number', 'صدرت الفاتورة رقم': 'Issued invoice no.', 'بمبلغ': 'for',
  'يُلغى أثر الفاتورة بالكامل بإشعار دائن مرسل للهيئة، ويُخصم مبلغ الكاش من الصندوق. لا يمكن حذف الفاتورة نفسها.': 'The invoice is reversed in full by a credit note sent to ZATCA, and the cash is taken from the cash box. The invoice itself cannot be deleted.',
  'سبب الإرجاع': 'Reason for refund', 'مثال: الخدمة لم تكتمل': 'e.g. the service was not finished', 'إصدار الإشعار': 'Issue credit note',
  'نسخة العميلة': "Customer's copy", 'نسخة المحل': "Shop's copy", 'نسخة الكوافيرة': "Stylist's copy", 'قسيمة': 'Slip',

  // queue
  'نداء': 'Call', 'نداء التالية': 'Call next', 'إرجاع': 'Undo', 'بالانتظار': 'Waiting', 'تحت الإجراء': 'In service', 'تقدير': 'estimated',
  'قبلها': 'ahead of her', 'تبدأ': 'starts', 'لا زبونات اليوم': 'No customers today', 'بلا زبونات اليوم:': 'No customers today:', 'لا توجد كوافيرات': 'No stylists', 'لا أحد في الانتظار': 'Nobody is waiting',
  'لكل كوافيرة أرقام تبدأ من 1 كل يوم. الوقت المتوقع من مدة كل خدمة، ويُحسب تلقائياً إذا لم يُضغط «انتهت».': 'Each stylist has her own numbers, starting at 1 every day. Expected times come from each service’s duration and run by themselves if nobody presses «Done».',

  // attendance
  'حضور': 'In', 'انصراف': 'Out', 'غياب': 'Absent', 'إجازة': 'Leave', 'حاضرة': 'Present', 'لم تُسجّل': 'Not recorded', 'حضور الجميع': 'Everyone in', 'انصراف الجميع': 'Everyone out',
  'حضور اليوم': "Today's attendance", 'خلاصة الشهر': 'Month summary', 'الموظفة': 'Employee', 'الدوام': 'Shift', 'الانصراف': 'Out', 'الحالة': 'Status',
  'وقت الحضور': 'Time in', 'وقت الانصراف': 'Time out', 'سُجّل حضور': 'Checked in', 'سُجّل انصراف': 'Checked out', 'تأخير': 'Late', 'إضافي': 'Overtime', 'خروج مبكر': 'Left early',
  'تحضير اليوم فقط.': 'Today only.', 'لا يوجد من يحتاج التسجيل': 'Nobody left to record', 'اليوم إجازة': 'Today is a day off',
  '«حضور الجميع» يسجّل كل من لم تُسجَّل بوقت الضغطة الآن، ثم عدّلي من تأخرت أو غابت. «انصراف الجميع» يسجّل وقت الضغطة، وبعد نهاية الدوام يُسجَّل وقت النهاية. دقائق التأخير والإضافي وتعديل الأيام السابقة للمالك أو المدير.':
    '«Everyone in» records everyone not yet recorded at the time of the press; then correct anyone late or absent. «Everyone out» records the press time, or the end of the shift once it is over. Late and overtime minutes and earlier days are for the owner or manager.',
  'اليوم يوم إجازة، وتسجيل الحضور يُحسب يوماً إضافياً لكل موظفة. هل تريدين المتابعة؟': 'Today is a day off; recording attendance counts as an extra day for each employee. Continue?',
  'أيام الحضور': 'Days present', 'أيام الغياب': 'Days absent', 'أيام التأخير': 'Days late', 'دقائق التأخير': 'Late minutes', 'رصيد الإجازة': 'Leave balance', 'أيام إضافية': 'Extra days',
  'تأكيد': 'Confirm', 'الغياب': 'Absences', 'التأخير': 'Late arrivals', 'الإجازات هذا الشهر': 'Leave this month', 'العمل في أيام الإجازة': 'Work on days off',
  'الإضافي': 'Overtime', 'الخصم': 'Deduction', 'خلاصة': 'Summary',

  // expenses
  'مصروف': 'Expense', 'مصروف (F4)': 'Expense (F4)', 'مصروف جديد': 'New expense', 'التاريخ': 'Date', 'التصنيف': 'Category', 'التصنيفات': 'Categories', 'تصنيف': 'Category',
  'البيان': 'Description', 'المبلغ': 'Amount', 'الدفع': 'Payment', 'بنك': 'Bank', 'كاش من الدرج': 'Cash from the drawer', 'حُفظ المصروف': 'Expense saved',
  'كل مصروف كاش يُخصم من مجموع الكاش في المحل. التصنيفات مطابقة لورقة الخصومات.': 'Every cash expense is taken from the cash in the shop. Categories match the deductions sheet.',
  'العمود في ورقة الخصومات': 'Column in the deductions sheet', 'تصنيف مصروف': 'Expense category', 'تعديل تصنيف': 'Edit category', 'حذف التصنيف': 'Delete category',
  'حُفظ التصنيف': 'Category saved', 'حُذف التصنيف': 'Category deleted', 'حذف المصروف': 'Delete expense', 'أُرسل طلب الحذف للاعتماد': 'Deletion sent for approval',
  'سيُحذف هذا المصروف نهائياً ويُسجّل ذلك في سجل العمليات.': 'This expense will be deleted for good and the deletion logged.',
  'إذا كان التصنيف مستخدماً في مصروفات سابقة يُخفى فقط وتبقى المصروفات باسمه.': 'If the category was used before it is only hidden, and past expenses keep its name.',
  'أغراض / أكل / سلف': 'Supplies / food / advances', 'بنك / إيجار / رسوم': 'Bank / rent / fees', 'أغراض (AGRAT)': 'Supplies (AGRAT)', 'أكل (FOOD)': 'Food (FOOD)',
  'سلف': 'Advances', 'رواتب بنك': 'Bank salaries', 'إيجار المحل': 'Shop rent', 'إيجار الشهر': "Month's rent", 'كهرباء': 'Electricity', 'ماء': 'Water',
  'فواتير الإنترنت': 'Internet bills', 'صيانة المحل (كهرباء وسباكة)': 'Shop maintenance (electric & plumbing)', 'صيانة الأدوات': 'Tool maintenance', 'شراء أجهزة': 'Equipment',
  'رسوم البلدية': 'Municipality fees', 'غرامات البلدية': 'Municipality fines', 'رسوم مكتب العمل': 'Labour office fees', 'غرامات مكتب العمل': 'Labour office fines',
  'رخصة الدفاع المدني': 'Civil defence licence', 'رسوم بنكية': 'Bank charges', 'رسوم حكومية أخرى': 'Other government fees', 'قوى': 'Qiwa', 'مدد': 'Mudad',
  'مسحوبات': 'Withdrawals', 'مسحوبات الشريك': "Partner's withdrawals", 'مسحوبات المدير': "Manager's withdrawals", 'مسحوبات مدام': "Madam's withdrawals", 'السجل التجاري': 'Commercial registration',

  // services
  'الخدمة': 'Service', 'القسم': 'Section', 'التسعير': 'Pricing', 'المدة': 'Duration', 'السعر': 'Price', 'تعديل': 'Edit', 'سعر ثابت': 'Fixed price', 'خدمة جديدة': 'New service',
  'الطول × اللون': 'length × colour', 'الطول × الكثافة × نوع الشعر': 'length × density × hair type', 'اسم الخدمة': 'Service name', 'مفعّلة': 'Active',
  'السعر يعتمد على': 'Price depends on', 'السعر الثابت': 'Fixed price', 'حفظ': 'Save', 'إلغاء': 'Cancel', 'إرسال للاعتماد': 'Send for approval', 'حُفظت الخدمة': 'Service saved',
  'تعديلاتك تُرسل للمدير أو المالك للاعتماد': 'Your changes go to the manager or owner for approval', 'أُرسل التعديل للمدير أو المالك للاعتماد': 'Change sent to the manager or owner for approval',
  'الاسم بالإنجليزي (للشاشة الإنجليزية)': 'English name (for the English screen)', 'اكتبي الأنواع أولاً': 'Type the kinds first',
  'الأنواع (افصلي بينها بفاصلة)، مثال: كامل ثقيل، كامل خفيف، مكياج عيون': 'Kinds (separate with commas), e.g. full heavy, full light, eye make-up',

  // approvals
  'الطلب': 'Request', 'التفاصيل': 'Details', 'اعتماد': 'Approve', 'رفض': 'Reject', 'معتمد': 'Approved', 'مرفوض': 'Rejected', 'بانتظار الاعتماد': 'Waiting for approval',
  'اعتُمد وطُبّق التعديل': 'Approved and applied', 'رُفض الطلب': 'Request rejected', 'طلباتك المرسلة للاعتماد.': 'Your requests sent for approval.',
  'تعديلات الكاشير على الخدمات والأسعار وتصنيفات المصروفات لا تُطبَّق حتى يعتمدها المالك أو المدير.': "The cashier's changes to services, prices and expense categories apply only once the owner or manager approves them.",
  'المستخدم': 'User', 'الوقت': 'Time', 'الإجمالي': 'Total', 'السبب': 'Reason', 'الاسم': 'Name', 'لا يوجد': 'None',
  'تعذّرت الطباعة': 'Printing failed', 'معاينة الطباعة': 'Print preview', 'نسخة احتياطية': 'Backup', 'حُفظت النسخة الاحتياطية': 'Backup saved', 'حُفظ الملف': 'File saved', 'تمت الطباعة': 'Printed',
});

/* Text with numbers in it */
const P = I18N.pattern;
P(/^\((\d+) سعر\)$/, (m) => `(${m[1]} prices)`);
P(/^\((\d+) نسخ\)$/, (m) => `(${m[1]} copies)`);
P(/^(\d+) (بند|بنود)$/, (m) => `${m[1]} ${m[1] === '1' ? 'item' : 'items'}`);
P(/^الضريبة (\d+)%$/, (m) => `VAT ${m[1]}%`);
P(/^رقم النداء: (.+)$/, (m) => `Call number: ${m[1]}`);
P(/^صدرت الفاتورة ([^؀-ۿ]+)$/, (m) => `Invoice ${m[1]} issued`);
P(/^الإرسال للهيئة: (.+)$/, (m, tr) => `ZATCA: ${tr(m[1])}`);
P(/^خلاصة (.+)$/, (m, tr) => `Summary · ${tr(m[1])}`);
P(/^نداء: (.+) رقم (\d+)$/, (m) => `Calling ${m[1]}, number ${m[2]}`);
P(/^نداء التالية لـ (.+)$/, (m) => `Call ${m[1]}'s next`);
P(/^المتوفر من (.+) (\d+(?:\.\d+)?) فقط$/, (m) => `Only ${m[2]} of ${m[1]} in stock`);
P(/^من (.+)$/, (m, tr) => `from ${tr(m[1])}`);
P(/^(.+) · اكتب رمزك السري للمتابعة$/, (m, tr) => `${tr(m[1])} · type your PIN to continue`);
P(/^محاولات كثيرة\. انتظر (\d+) ثانية ثم حاول$/, (m) => `Too many tries. Wait ${m[1]} seconds and try again`);
P(/^الصبغة حسب الطول × اللون، والاستشوار حسب الطول × الكثافة × نوع الشعر، والمكياج حسب النوع\. في البيت: كل خدمة تزيد بنسبتها \(الافتراضي (\d+)%\) والحد الأدنى للفاتورة ([\d.,]+) ر\.س\.(.*)$/,
  (m, tr) => `Colour is priced by length × colour, blow-dry by length × density × hair type, make-up by type. At home each service goes up by its own percentage (default ${m[1]}%) and the invoice minimum is ${m[2]} SAR.${m[3] ? ' ' + tr(m[3].trim()) : ''}`);

// 1.4.0 encrypted cloud backup
I18N.add({
  'النسخ السحابي': 'Cloud backup', 'نسخة مشفّرة خارج المحل': 'An encrypted copy outside the shop', 'غير مفعّل': 'Off', 'متوقف': 'Stopped', 'يعمل': 'Working',
  'موقوف بالحد': 'Stopped at the limit', 'تعذّر الرفع': 'Upload failed', 'إعداد النسخ السحابي': 'Set up cloud backup', 'نسخ الآن': 'Back up now', 'رمز الاسترجاع': 'Restore code',
  'الحدود': 'Limits', 'استرجاع من السحابة': 'Restore from the cloud', 'تغيير الإعداد': 'Change settings', 'إيقاف': 'Turn off', 'حفظ واختبار': 'Save and test',
  'نوع التخزين': 'Storage type', 'عنوان التخزين (Endpoint)': 'Storage address (Endpoint)', 'عنوان التخزين': 'Storage address', 'اسم الحاوية (Bucket)': 'Bucket name', 'الحاوية': 'Bucket',
  'المنطقة (تُعرف من العنوان في Alibaba)': 'Region (read from the address for Alibaba)', 'المنطقة (اختياري)': 'Region (optional)', 'كلمة سر التشفير': 'Encryption passphrase', 'تأكيدها': 'Confirm it',
  'أقصى عدد نسخ في اليوم': 'Most backups per day', 'حد التكلفة الشهري (دولار)': 'Monthly cost limit (USD)', 'حدود الاستخدام': 'Usage limits',
  'متوافق مع S3 (Oracle وغيرها)': 'S3-compatible (Oracle and others)', 'متوافق مع S3': 'S3-compatible', 'لم تُرفع بعد': 'none yet', 'عرض الرمز': 'Show code', 'نسخ': 'Copy',
  'عرض النسخ': 'Show backups', 'فتح النسخة': 'Open backup', 'استرجاع الآن': 'Restore now', 'المحل': 'Shop', 'وقت النسخة': 'Backup time', 'عدد الفواتير': 'Invoices',
  'آخر فاتورة': 'Last invoice', 'من جهاز': 'From computer', 'بعد البيع': 'after a sale', 'يومية': 'daily', 'شهرية': 'monthly',
  'استعادة من ملف نسخة احتياطية': 'Restore from a backup file',
  'برمز الاسترجاع وكلمة سر التشفير من الجهاز السابق: يصبح هذا الجهاز هو الرئيسي ببياناته.': "With the restore code and encryption passphrase from the earlier computer: this one becomes the main device with that data.",
  'لا يوجد رمز؟ أدخل بيانات التخزين': 'No code? Enter the storage details',
  'الصق «رمز الاسترجاع» من إعدادات الجهاز السابق (الإعدادات ← النسخ السحابي ← رمز الاسترجاع).': 'Paste the restore code from the earlier computer (Settings → Cloud backup → Restore code).',
  'اختر النسخة (الأحدث أولاً)، واكتب كلمة سر التشفير.': 'Pick a backup (newest first) and type the encryption passphrase.',
  'النسخ السحابي يديره المالك.': 'Cloud backup is managed by the owner.',
  'النسخ السحابي يُدار من الجهاز الرئيسي، وهو يرفع البيانات كلها بما فيها مبيعات هذا الجهاز.': "Cloud backup runs on the main device, and it uploads all the data including this computer's sales.",
  'بعد كل بيع يرفع البرنامج نسخة مشفرة من البيانات كلها إلى حاوية تخزين يملكها المحل. التشفير يتم على هذا الجهاز بكلمة سر يختارها المالك، فلا تستطيع شركة التخزين ولا غيرها قراءتها. إذا تعطل الجهاز تُسترجع البيانات على جهاز جديد من شاشة الإعداد الأولى.':
    "After every sale the program uploads an encrypted copy of all the data to a storage bucket the shop owns. It is encrypted on this computer with a passphrase the owner chooses, so neither the storage company nor anyone else can read it. If this computer fails, the data is restored on a new one from the first setup screen.",
  'المفتاح يُحفظ مشفّراً بتشفير ويندوز على هذا الجهاز فقط، ولا يدخل في قاعدة البيانات ولا ينتقل للجهاز الفرعي. كلمة سر التشفير يختارها المالك ويحفظها مكتوبة خارج الجهاز: بدونها لا تُفتح أي نسخة، ولا يستطيع أحد استرجاعها له.':
    'The key is kept encrypted by Windows on this computer only; it is not in the database and never goes to the second device. The owner chooses the encryption passphrase and keeps it written down away from the computer: without it no backup can be opened, and nobody can recover it.',
  'عند الحفظ يرفع البرنامج ملف اختبار صغيراً ويقرؤه ويحذفه، ثم يرفع أول نسخة ويتأكد أنها تُفتح.': 'On save the program uploads a small test file, reads it back and deletes it, then uploads the first backup and checks that it opens.',
  'يحسب البرنامج تكلفة ما يرفعه بأسعار أعلى من أسعار الشركة احتياطاً، ويتوقف عن الرفع قبل بلوغ الحد. هذا الحد يضبط البرنامج فقط، وليس سقفاً في حساب الشركة نفسه.':
    "The program prices its own uploads above the provider's prices to be safe, and stops uploading before the limit. This limit controls the program only; it is not a cap on the provider account itself.",
  'الرمز يحمل عنوان التخزين والمفتاح، ويُكتب في الجهاز الجديد عند «استرجاع من السحابة». لا يفتح النسخ وحده: تلزم معه كلمة سر التشفير.':
    'The code holds the storage address and key, and is entered on the new computer under "Restore from the cloud". It cannot open the backups alone: the encryption passphrase is also needed.',
  'احفظه في مكان آمن مع كلمة سر التشفير (ورقة عند المالك، أو مدير كلمات مرور). لا ترسله في محادثة أو بريد.': "Keep it somewhere safe with the encryption passphrase (on paper with the owner, or a password manager). Don't send it in a chat or email.",
  'تغيير كلمة سر التشفير (النسخ القديمة تبقى بكلمتها القديمة)': 'Change the encryption passphrase (older backups keep the old one)',
  'هذه النسخة ما زالت على البيانات التجريبية.': 'This backup still has the demo data.',
  'جارٍ الاتصال…': 'Connecting…', 'جارٍ جلب قائمة النسخ…': 'Fetching the list of backups…', 'جارٍ التنزيل وفك التشفير…': 'Downloading and decrypting…', 'جارٍ الاسترجاع…': 'Restoring…',
  'جارٍ الاختبار ورفع أول نسخة…': 'Testing and uploading the first backup…', 'تم الاسترجاع. يُعاد تشغيل البرنامج…': 'Restored. Restarting the program…',
  'رُفعت نسخة جديدة': 'A new backup was uploaded', 'حُفظت الحدود': 'Limits saved', 'نُسخ الرمز': 'Code copied', 'أُوقف النسخ السحابي': 'Cloud backup turned off',
  'تم: النسخ السحابي يعمل، ورُفعت أول نسخة وتم التأكد منها': 'Done: cloud backup is on, and the first backup was uploaded and checked',
  'إيقاف النسخ السحابي': 'Turn off cloud backup',
  'يتوقف الرفع ويُحذف المفتاح من هذا الجهاز. النسخ الموجودة في السحابة تبقى كما هي، ويمكن إعادة التفعيل لاحقاً.': 'Uploads stop and the key is removed from this computer. Backups already in the cloud stay as they are, and it can be turned on again later.',
  // remote support
  'الدعم عن بُعد': 'Remote support', 'تشغيل': 'Start', 'فتح موقع AnyDesk': 'Open the AnyDesk site', 'جارٍ التجهيز…': 'Preparing…',
  'يفتح برنامج AnyDesk ليتصل المبرمج بهذا الجهاز ويساعدك.': 'Opens AnyDesk so the programmer can connect to this computer and help you.',
  'اضغط «تشغيل».': 'Press «Start».', 'تظهر نافذة AnyDesk وفيها رقم هذا الجهاز. اقرأ الرقم للمبرمج.': 'The AnyDesk window shows this computer’s number. Read it to the programmer.',
  'عندما يظهر طلب الاتصال اضغط «قبول». ينتهي الاتصال متى أغلقت نافذة AnyDesk.': 'When the connection request appears, press «Accept». Closing the AnyDesk window ends the connection.',
  'أول مرة يُنزَّل البرنامج من موقع AnyDesk (حوالي 9 ميجابايت) ويحتاج اتصال إنترنت، ويُتحقق من توقيعه قبل كل تشغيل.': 'The first time, AnyDesk is downloaded from its own site (about 9 MB) and needs internet. Its signature is checked before every start.',
  'فُتح AnyDesk. اقرأ رقم هذا الجهاز للمبرمج، ثم اضغط «قبول» عند طلب الاتصال.': 'AnyDesk is open. Read this computer’s number to the programmer, then press «Accept» when the request appears.',
  'تعذّر تشغيل برنامج الدعم': 'Could not start the support program',
  'تعذّر تنزيل برنامج الدعم. تأكد من اتصال الإنترنت ثم حاول مرة أخرى، أو نزّله من موقع AnyDesk.': 'Could not download the support program. Check the internet connection and try again, or download it from the AnyDesk site.',
  'الملف الذي وصل ليس نسخة موقّعة من AnyDesk، فلم يُشغَّل. حاول لاحقاً أو نزّله من موقع AnyDesk.': 'The file received is not a signed copy of AnyDesk, so it was not started. Try later or download it from the AnyDesk site.',
  // 1.4.2 cashier's temporary rights
  'إيقاف الآن': 'Stop now', 'الكاشير يستطيع الآن إضافة وتعديل:': 'The cashier can now add and edit:',
  'إيقاف صلاحية الكاشير المؤقتة': "Stop the cashier's temporary rights", 'أُوقفت صلاحية الكاشير المؤقتة': "The cashier's temporary rights were stopped",
  'لن يستطيع الكاشير بعد الآن إضافة أو تعديل الخدمات والمنتجات بنفسه، وتعود تعديلاته طلبات تحتاج اعتمادك. يمكنك منحها من جديد من «الصلاحيات».': 'The cashier will no longer add or edit services and products directly; changes go back to requests that need your approval. You can grant it again from «Permissions».',
  // 1.4.2 staff names and offers for the cashier
  'الخدمات والأسعار والعروض': 'Services, prices and offers', 'أسماء الموظفات': 'Staff names', 'تحسب لها نسبة': 'Earns commission',
  'أضيفي موظفة جديدة أو صحّحي اسمها. الرواتب والوثائق والإجازات يدخلها المالك.': "Add a new staff member or correct a name. Salaries, documents and leave are entered by the owner.",
  'الرواتب والوثائق يدخلها المالك من صفحة الموظفات.': 'The owner enters salaries and documents on the staff page.', 'حُفظت الموظفة': 'Staff member saved',
  'لن يستطيع الكاشير بعد الآن إضافة أو تعديل الخدمات والعروض والمنتجات والموظفات بنفسه، وتعود تعديلاته طلبات تحتاج اعتمادك. يمكنك منحها من جديد من «الصلاحيات».': 'The cashier will no longer add or edit services, offers, products and staff directly; service changes go back to requests that need your approval. You can grant it again from «Permissions».',
  // 1.4.3 staff documents, permit reminders, customers, receipt width
  'الموظفات ووثائقهن': 'Staff and their documents', 'تذكيرات التصاريح': 'Permit reminders', 'تذكيرات التصاريح والرخص': 'Permit and licence reminders',
  'إضافة الموظفات ووثائقهن (بدون الرواتب)': 'Add staff and their documents (no salaries)', 'الجواز': 'Passport', 'رقم الجواز': 'Passport no.', 'انتهاء الجواز': 'Passport expiry',
  'أضيفي موظفة جديدة أو صحّحي اسمها ووثائقها وتواريخ انتهائها. الرواتب والإجازات يدخلها المالك.': 'Add a staff member or correct her name, documents and expiry dates. Salaries and leave are entered by the owner.',
  'الرواتب والإجازات يدخلها المالك من صفحة الموظفات. التنبيه يظهر قبل انتهاء كل وثيقة.': 'The owner enters salaries and leave on the staff page. An alert shows before each document expires.',
  'موظفة جديدة': 'New staff member', 'الوظيفة': 'Job title', 'تحسب لها نسبة على الهدف': 'Earns commission on target', 'بدون نسبة': 'No commission',
  'التنبيهات والتصاريح': 'Alerts & permits', 'رخصة البلدية، الدفاع المدني، السجل التجاري، الإيجار…': 'Municipality licence, civil defence, CR, rent…',
  'الإقامة وبطاقة الصحة وبطاقة العمل والجواز لكل موظفة، والإيجار والسجل التجاري والتصاريح، والمخزون تحت الحد.': 'Iqama, health card, work card and passport for each staff member, rent, CR and permits, and low stock.',
  'العملاء': 'Customers', 'عميلة جديدة': 'New customer', 'حُفظت العميلة': 'Customer saved', 'بحث بالاسم أو الجوال': 'Search by name or mobile', 'الزيارات': 'Visits', 'آخر زيارة': 'Last visit',
  'كل عميلة لها جوال تُحفظ تلقائياً مع الفاتورة، ويظهر اسمها عند كتابة رقمها في البيع. من هنا تضيفين عميلة أو تصحّحين اسمها ورقمها.': 'Every customer with a mobile is saved with her invoice, and her name fills in when her number is typed at the sale. Here you can add a customer or correct a name or number.',
  'الفواتير السابقة تبقى بالاسم الذي صدرت به.': 'Past invoices keep the name they were issued with.', 'اسم العميلة مطلوب': 'Customer name is required',
  'عرض ورق الطابعة': 'Printer paper width', '80 مم': '80 mm', '58 مم': '58 mm', 'الجوال': 'Mobile',
  'لن يستطيع الكاشير بعد الآن إضافة أو تعديل الخدمات والعروض والمنتجات والموظفات ووثائقهن والتصاريح بنفسه، وتعود تعديلاته طلبات تحتاج اعتمادك. يمكنك منحها من جديد من «الصلاحيات».': 'The cashier will no longer add or edit services, offers, products, staff, documents and permits directly; service changes go back to requests that need your approval. You can grant it again from «Permissions».',
});

// 1.4.4: the cashier's newer tabs (staff documents, permits, products, offers, services) and the owner's permissions page
I18N.add({
  // staff and documents
  'الجنسية': 'Nationality', 'رقم الإقامة': 'Iqama no.', 'انتهاء الإقامة': 'Iqama expiry', 'انتهاء بطاقة الصحة': 'Health card expiry',
  'انتهاء بطاقة العمل / البلدية': 'Work / baladiya card expiry', 'بطاقة العمل / البلدية': 'Work / baladiya card', 'الإقامة': 'Iqama', 'بطاقة الصحة': 'Health card', 'بطاقة العمل': 'Work card',
  'الموظفات ووثائقهن': 'Staff and their documents', 'بيانات موظفة': 'Staff details', 'موظفة جديدة': 'New staff member', 'كوافيرة': 'Stylist', 'عامل': 'Worker', 'إداري': 'Admin',
  'الراتب النظامي': 'Basic salary', 'الراتب النظامي (بنك)': 'Basic salary (bank)', 'المستحق': 'Due', 'النسبة': 'Commission', 'الإجازات': 'Leave', 'تواريخ الإجازات': 'Leave dates',
  'المأخوذ': 'taken', 'تسجيل إجازة': 'Record leave', 'بداية العقد': 'Contract start', 'بداية الدوام': 'Shift start', 'نهاية الدوام': 'Shift end', 'على رأس العمل': 'Working', 'يوم': 'day', 'الأيام': 'Days',
  'اضغطي على رصيد الإجازة لترَي تواريخ الإجازات المأخوذة. الوثائق بالأصفر قبل 2 أشهر من الانتهاء وبالأحمر قبل 1 شهر. المستحق الشهري = الراتب النظامي + سلف.':
    'Tap a leave balance to see the leave dates taken. Documents turn yellow 2 months before expiry and red 1 month before. Monthly due = basic salary + advance.',
  'تنبيه امتثال: تسجيل جزء ثابت من الأجر الفعلي باسم «سلفة» قد يتعارض مع حماية الأجور (مدد) والتأمينات. المسميات قابلة للتعديل من الإعدادات، ويُنصح بمراجعة محاسب قبل اعتمادها.':
    'Compliance note: recording a fixed part of the real wage as an «advance» may conflict with wage protection (Mudad) and GOSI. The names can be changed in Settings; check with an accountant before relying on them.',
  'اسم الموظفة مطلوب': 'Staff name is required', 'تاريخ غير صحيح': 'Invalid date', 'الموظفة غير موجودة': 'Staff member not found',
  // alerts and permits
  'تذكير': 'Reminder', 'تذكير جديد': 'New reminder', 'المستوى': 'Level', 'البند': 'Item', 'المتبقي': 'Left', 'أقل من شهر': 'Under a month', 'أقل من شهرين': 'Under two months',
  'التذكيرات الثابتة': 'Fixed reminders', 'العنوان': 'Title', 'ملاحظة': 'Note', 'دفعة سنوية': 'Yearly payment', 'تنبيه': 'Alert', 'حُفظ التذكير': 'Reminder saved',
  'مثال: رخصة البلدية للصالون': 'e.g. salon baladiya licence', 'رخصة البلدية': 'Baladiya licence', 'تجديد السجل التجاري': 'CR renewal', 'تجديد عقد الإيجار': 'Rent contract renewal',
  // products and purchases
  'المنتجات تُباع من نقطة البيع وتنقص من المخزون. المشتريات تزيد الكمية، وما دُفع كاش يُخصم من مجموع الكاش.': 'Products are sold at the point of sale and come off the stock. Purchases add to the quantity, and what was paid in cash comes off the cash total.',
  'فاتورة مشتريات': 'Purchase invoice', 'المخزون': 'Stock', 'المنتج المرتبط بخدمة ينقص تلقائياً مع كل فاتورة': 'A product linked to a service goes down by itself with every invoice',
  'المنتج': 'Product', 'سعر البيع': 'Sale price', 'سعر البيع (0 = للاستهلاك فقط)': 'Sale price (0 = for use in services only)', 'الكمية': 'Quantity', 'الكمية الافتتاحية': 'Opening quantity',
  'مرتبط بـ': 'Linked to', 'يكفي تقريباً': 'Lasts about', 'تحت الحد': 'Below minimum', 'استهلاك': 'Used in services', 'زبونة': 'customers', 'الرقم': 'No.', 'المورد': 'Supplier',
  'لا توجد بيانات': 'No data', 'التكلفة': 'Cost', 'تكلفة الوحدة': 'Unit cost', 'حد التنبيه': 'Alert below', 'منتج جديد': 'New product', 'عليها ضريبة': 'VAT applies',
  // offers and services
  'العرض المفعّل يظهر للكاشير في شاشة البيع ضمن خانة «العرض». الخصم نسبة من الفاتورة أو مبلغ ثابت، ويظهر في الفاتورة المطبوعة وفي ملف الهيئة.':
    'An active offer shows to the cashier on the sale screen under «Offer». The discount is a percentage of the invoice or a fixed amount, and it shows on the printed invoice and in the ZATCA file.',
  'عرض جديد': 'New offer', 'العرض': 'Offer', 'نسبة من الفاتورة': 'Percentage of the invoice', 'مبلغ ثابت': 'Fixed amount', 'مفعّل': 'Active', 'نوع الخصم': 'Discount type', 'القيمة': 'Value',
  'اسم العرض (يظهر في الفاتورة)': 'Offer name (shown on the invoice)', 'مبلغ ثابت بالريال': 'Fixed amount in SAR', 'نسبة % من الفاتورة': '% of the invoice', 'مثال: عرض اليوم الوطني': 'e.g. National Day offer',
  'حُفظ العرض': 'Offer saved', 'عرض': 'Show', 'زيادة الخدمة في البيت % (فارغ = 25%)': 'Home service increase % (empty = 25%)', 'مدة الخدمة بالدقائق (لتقدير الانتظار، فارغ = 30)': 'Service length in minutes (for the waiting estimate, empty = 30)',
  'ر.س': 'SAR',
  // permissions page and the owner's band
  'اختر ما يستطيع كل دور فعله وما يراه من بيانات. المالك يرى كل شيء دائماً. «واجهة بيع مبسطة» تعني أن المستخدم يرى شاشة البيع فقط دون القوائم والتقارير.':
    'Choose what each role can do and which data it sees. The owner always sees everything. «Simple sale screen» means the user sees only the sale screen, without menus and reports.',
  'نقطة البيع وإصدار الفواتير': 'Point of sale and issuing invoices', 'تطبيق العروض في البيع': 'Apply offers in a sale', 'عرض الفواتير السابقة': 'View past invoices', 'المرتجع (إشعار دائن)': 'Refunds (credit note)',
  'رؤية مبلغ الكاش في المحل': 'See the cash in the shop', 'تسجيل المصروفات والسندات': 'Record expenses and vouchers', 'استلام الكاش وتصفيره': 'Collect the cash and reset it', 'الدخل والخصومات': 'Income and deductions',
  'تحضير اليوم (حضور وانصراف الجميع)': "Today's attendance (everyone in and out)", 'تعديل الحضور والتأخير والإضافي وأيام الإجازة': 'Edit attendance, lateness, overtime and days off',
  'بيانات الموظفات والسلف والإجازات': 'Staff records, advances and leave', 'الخدمات والأسعار والعروض (مباشرة)': 'Services, prices and offers (directly)',
  'اقتراح تعديل الخدمات والتصنيفات (يحتاج اعتماد)': 'Suggest changes to services and categories (needs approval)', 'اعتماد التعديلات المقترحة': 'Approve suggested changes',
  'أرصدة الهدايا المدفوعة مسبقاً': 'Prepaid gift balances', 'الواجهة': 'Screen', 'واجهة بيع مبسطة (بدون قوائم)': 'Simple sale screen (no menus)', 'الإعداد': 'Setup', 'الحماية': 'Security', 'عام': 'General',
  'حفظ صلاحيات الكاشير': "Save the cashier's permissions", 'حفظ صلاحيات المدير': "Save the manager's permissions", 'الافتراضي': 'Default', 'تبدأ بشاشة البيع فقط': 'Starts on the sale screen only',
  'صلاحية مؤقتة': 'Temporary permission', 'تُلغى تلقائياً بعد آخر يوم': 'Ends by itself after the last day', 'الدور': 'Role', 'الصلاحية': 'Permission', 'حتى يوم (يشمله)': 'Until (inclusive)',
  'إضافة': 'Add', 'حتى': 'until', 'أضافها': 'Added by', 'سارية': 'Active', 'حسب الجهاز': 'Per device', 'مجموع الكاش': 'Cash total', 'بدء التشغيل الفعلي': 'Start live use',
  'بيع': 'Sale', 'إصدار': 'Issue', 'متابعة': 'Continue',
  // owner's home
  'كل الأرقام من الفواتير المسجلة': 'all figures from recorded invoices', 'آخر 7 أيام': 'Last 7 days', 'آخر الفواتير': 'Latest invoices', 'أعلى الموظفات اليوم': 'Top staff today',
  'إجمالي المبيعات اليومية': 'Total daily sales', 'مبيعات اليوم': "Today's sales", 'مبيعات الشهر': "This month's sales", 'صافي اليوم': "Today's net", 'مصروفات اليوم': "Today's expenses",
  'شبكة وتحويل': 'Card and transfer', 'فواتير': 'invoices', 'عداد الفواتير ICV': 'Invoice counter ICV', 'الربط مع فاتورة': 'Fatoora link', 'بانتظار رمز OTP': 'Waiting for the OTP',
  'يتراكم حتى يستلمه المالك': 'Builds up until the owner collects it',
});
P(/^(\d+) يوم$/, (m) => `${m[1]} ${m[1] === '1' ? 'day' : 'days'}`);
P(/^(.+): المتبقي (\d+(?:\.\d+)?)$/, (m, tr) => `${tr(m[1])}: ${m[2]} left`);
P(/^\((\d+(?:\.\d+)?) زبونة\/وحدة\)$/, (m) => `(${m[1]} customers/unit)`);
P(/^مشتريات (.+)$/, (m) => `Purchases ${m[1]}`);
P(/^تحديث (\d[\d.]*)$/, (m) => `Update ${m[1]}`);
P(/^الكاشير يستطيع الآن إضافة وتعديل: (.+)[،,] حتى$/, (m, tr) => `The cashier can now add and edit: ${m[1].split(/[،,]\s*/).map((x) => tr(x)).join(', ')}, until`);
P(/^(.+): المتبقي (\d+(?:\.\d+)?) \(يكفي تقريباً (\d+(?:\.\d+)?) زبونة\)$/, (m, tr) => `${tr(m[1])}: ${m[2]} left (lasts about ${m[3]} customers)`);
P(/^تذكرة (.+)$/, (m) => `Ticket · ${m[1]}`);
I18N.add({ 'تذكرة الخدمة': 'Service ticket', 'تذكرة خدمة لكل كوافيرة (رقم النداء وخدماتها)': 'A service ticket for each stylist (call number and her services)', 'تذكرة خدمة لكل كوافيرة': 'Service ticket per stylist' });

// 1.4.5 updates button for every user
I18N.add({ 'التحديثات': 'Updates', 'الإصدار الحالي': 'Current version', 'سجّل الدخول أولاً': 'Please sign in first',
  'البرنامج يفحص التحديثات وينزّلها بنفسه عند التشغيل وكل 6 ساعات. عند الجاهزية اضغطي «تثبيت الآن وإعادة التشغيل»، أو أغلقي البرنامج وافتحيه من جديد. البيانات لا تتأثر بالتحديث.':
    'The program checks for updates and downloads them by itself at start-up and every 6 hours. When one is ready, press «Install now and restart», or close the program and open it again. Your data is not affected.' });
P(/^تحديث (.+) جاهز$/, (m) => `Update ${m[1]} ready`);
P(/^تنزيل التحديث (\d+)%$/, (m) => `Downloading update ${m[1]}%`);
I18N.add({ 'لم يتم الفحص بعد': 'Not checked yet', 'جارٍ الفحص…': 'Checking…', 'لديك أحدث إصدار': 'You have the latest version', 'تثبيت الآن وإعادة التشغيل': 'Install now and restart',
  'التحقق من التحديثات': 'Check for updates', 'لم يُحدَّد رابط التحديثات بعد': 'No update link set yet', 'هذه نسخة تطوير، والتحديث يعمل في النسخة المثبتة.': 'This is a development copy; updates work in the installed program.',
  'لا يوجد تحديث جاهز': 'No update is ready', 'التحديث يعمل في النسخة المثبتة فقط': 'Updates work only in the installed program' });
P(/^جارٍ تنزيل الإصدار (.+)$/, (m) => `Downloading version ${m[1]}`);
P(/^الإصدار (.+) جاهز للتثبيت$/, (m) => `Version ${m[1]} is ready to install`);
P(/^تعذّر الفحص: (.*)$/, (m) => `Could not check: ${m[1]}`);

// 1.4.6 receipt printer, licence reminders, expiry alarm
I18N.add({ 'الفاتورة فقط': 'Invoice only', 'اختاري طابعة الفواتير': 'Choose the receipt printer',
  'اختاري الطابعة الحرارية مرة واحدة. بعدها تُطبع الفاتورة وتذكرة كل كوافيرة معاً مباشرة، كل ورقة منفصلة.': 'Choose the thermal printer once. After that the invoice and each stylist\'s ticket print together straight away, each on its own paper.',
  'الافتراضية': 'Default', 'طباعة عبر نافذة ويندوز هذه المرة': 'Use the Windows print window this time', 'اختر الطابعة': 'Choose the printer',
  'تعديل التذكير': 'Edit reminder', 'رقم الرخصة أو الوثيقة': 'Licence / document number', 'تاريخ الانتهاء': 'Expiry date', 'المبلغ (اختياري)': 'Amount (optional)',
  'مثال: السجل التجاري، رخصة البلدية': 'e.g. Commercial registration, Baladiya licence', 'حذف التذكير': 'Delete reminder',
  'سيُحذف هذا التذكير ولن يظهر تنبيهه بعد الآن.': 'This reminder will be deleted and its alert will no longer show.', 'التذكير غير موجود': 'Reminder not found',
  'نافذة تنبيه قبل (أيام)': 'Alarm window before (days)', 'نافذة تنبيه قبل الانتهاء (أيام)': 'Alarm window before expiry (days)',
  'تنبيه: وثائق تنتهي قريباً': 'Alert: documents expiring soon', 'فتح التنبيهات': 'Open alerts', 'تم': 'OK', 'منتهية': 'Expired', 'تنتهي اليوم': 'Ends today' });
P(/^هذه الوثائق انتهت أو تنتهي خلال (\d+) أيام\. جدّديها ثم اكتبي التاريخ الجديد\.$/, (m) => `These documents have expired or expire within ${m[1]} days. Renew them, then enter the new date.`);
I18N.add({ 'السجل التجاري للمنشأة': "The shop's commercial registration", 'يُرسل مع كل فاتورة إلى الهيئة': 'Sent to ZATCA with every invoice', 'رقم السجل التجاري': 'CR number',
  'رقم تجريبي، اكتبي الرقم الصحيح': 'Sample number, enter the real one', 'رقم السجل التجاري (10 أرقام)': 'CR number (10 digits)', 'رقم السجل التجاري 10 أرقام': 'The CR number has 10 digits',
  'هذا الرقم يُكتب في ملف الفاتورة الذي يُرسل إلى هيئة الزكاة والضريبة. لتاريخ انتهاء السجل أضيفي تذكيراً بالأسفل.': 'This number goes into the invoice file sent to ZATCA. For the CR expiry date, add a reminder below.',
  'حُفظ رقم السجل التجاري': 'CR number saved', 'بعد الربط بالهيئة يغيّره المالك فقط': 'After linking with ZATCA only the owner can change it' });
I18N.add({ 'عرض فقط': 'View only', 'بيانات المحل حتى': 'Shop data as of', 'الآن': 'just now', 'تحديث': 'Refresh', 'التفاصيل': 'Details',
  'جهاز عرض فقط · الرموز نفسها التي في جهاز المحل · بيانات المحل حتى': "View-only computer · same PINs as the shop's computer · shop data as of", 'جهاز عرض فقط': 'View-only computer', 'جهاز عرض فقط (المالك أو المدير)': 'View-only computer (owner or manager)',
  'الرمز المبدئي لا يعمل على جهاز العرض. غيّره أولاً من جهاز المحل': "The starting PIN does not work on a view-only computer. Change it first on the shop's computer",
  'صورة': 'Picture', 'تعذّر تجهيز الصورة، حاول مرة أخرى': 'The picture could not be made, try again', 'صورة للواتساب': 'Picture for WhatsApp', 'حُفظت الصورة ونُسخت. افتح واتساب واضغط Ctrl+V': 'Picture saved and copied. Open WhatsApp and press Ctrl+V', 'نُسخت الصورة. افتح واتساب واضغط Ctrl+V': 'Picture copied. Open WhatsApp and press Ctrl+V',
  'لكل موظفة: عدد الخدمات والإيراد والنسبة.': 'For each beautician: services, income and commission.',
  'يعرض بيانات المحل من النسخ السحابية من أي مكان، وبنفس رموز الدخول. لا يبيع ولا يعدّل.': "Shows the shop's data from the cloud copies, from anywhere, with the same PINs. It does not sell or change anything.",
  'يعرض هذا الجهاز بيانات المحل كلها من النسخ السحابية: المبيعات والفواتير والتقارير والموظفات والسجل. لا يبيع ولا يعدّل شيئاً، ولا يرفع أي ملف. تصل البيانات بعد البيع في المحل بدقيقتين إلى ثلاث تقريباً.': "This computer shows all the shop's data from the cloud copies: sales, invoices, reports, staff and the log. It does not sell, change or upload anything. Data arrives about two to three minutes after a sale in the shop.",
  'رمز العرض أو رمز الاسترجاع': 'View code or restore code', 'أو أدخل بيانات التخزين (يُفضّل مفتاح للقراءة فقط)': 'Or enter the storage details (a read-only key is best)',
  'ربط للعرض': 'Link for viewing', 'الصق الرمز، أو اكتب الحاوية والمفتاحين': 'Paste the code, or type the bucket and both keys', 'جارٍ الاتصال وفتح آخر نسخة…': 'Connecting and opening the latest copy…',
  'تم التحديث قبل لحظات': 'Refreshed a moment ago', 'وصلت بيانات جديدة من المحل': 'New data arrived from the shop', 'لا توجد نسخة أحدث من المحل بعد': 'No newer copy from the shop yet',
  'وقت آخر نسخة من المحل': "Time of the shop's latest copy", 'آخر فحص': 'Last check', 'الفحص التلقائي': 'Automatic check', 'عدد الفواتير في النسخة': 'Invoices in the copy', 'جهاز المحل': "Shop's computer",
  'يرفع جهاز المحل نسخة بعد البيع بدقيقة أو دقيقتين (مرة كل دقيقتين على الأكثر)، وهذا الجهاز يفحص كل دقيقة وينزّل الجديدة فقط. البيع والتعديل من جهاز المحل.': "The shop's computer uploads a copy a minute or two after a sale (at most every 2 minutes); this computer checks every minute and downloads only new ones. Selling and changes are done on the shop's computer.", 'كل دقيقة': 'every minute',
  'تحديث الآن': 'Refresh now', 'إلغاء الربط': 'Unlink', 'إلغاء ربط جهاز العرض': 'Unlink the view-only computer',
  'يُحذف المفتاح والنسخة المحفوظة من هذا الجهاز ويعود لشاشة الإعداد. بيانات المحل والنسخ السحابية لا تتأثر.': 'The key and the saved copy are removed from this computer and it returns to the setup screen. The shop and the cloud copies are not affected.',
  'هذا الجهاز للعرض فقط: التعديل والبيع من جهاز المحل': "This computer is view only: selling and changes are done on the shop's computer",
  'هذا ليس جهاز عرض': 'This is not a view-only computer', 'جهاز العرض غير مربوط': 'The view-only computer is not linked', 'لا توجد نسخة محفوظة على هذا الجهاز': 'No copy is saved on this computer',
  'تغيّرت كلمة سر التشفير في جهاز المحل. اربط جهاز العرض من جديد بكلمة السر الجديدة.': "The encryption passphrase changed on the shop's computer. Link this computer again with the new passphrase." });
P(/^تم الربط بـ (.+): آخر نسخة (.+)\. يُعاد تشغيل البرنامج…$/, (m) => `Linked to ${m[1]}: latest copy ${m[2]}. Restarting…`);
P(/^قبل (\d+) دقيقة$/, (m) => `${m[1]} min ago`); P(/^قبل (\d+) ساعة$/, (m) => `${m[1]} h ago`); P(/^قبل (\d+) يوم$/, (m) => `${m[1]} days ago`);
P(/^\((قبل .+|الآن)\)$/, (m, t) => '(' + t(m[1]) + ')');
P(/^جهاز المحل على إصدار أحدث \((.+)\)\. حدّث البرنامج هنا ليعرض كل شيء\.$/, (m) => `The shop's computer is on a newer version (${m[1]}). Update this program to see everything.`);
/* the owner's phone page (1.4.7) */
I18N.add({ 'بيانات المحل': 'Shop data', 'عرض المالك من الجوال': "Owner's view from the phone", 'إعادة المحاولة': 'Try again', 'الصفحات': 'Pages', 'الجوال': 'Phone',
  'تذكّر على هذا الجوال (لا تُطلب كلمة السر في كل مرة؛ رمز المالك يبقى مطلوباً)': "Remember on this phone (the passphrase isn't asked every time; the owner PIN still is)",
  'مفتاح الوصول (AccessKey ID) غير صحيح أو موقوف': 'The AccessKey ID is wrong or disabled',
  'رفض التخزين توقيع الطلب: تأكد من المفتاح السري (AccessKey Secret) ومن ضبط ساعة الجوال': "The storage refused the request signature: check the AccessKey Secret and the phone's clock",
  'المفتاح لا يملك صلاحية القراءة من هذه الحاوية': 'This key is not allowed to read this bucket', 'اسم الحاوية غير صحيح، أو هي في منطقة أخرى': 'The bucket name is wrong, or it is in another region',
  'ساعة الجوال غير مضبوطة: اضبط التاريخ والوقت تلقائياً': "The phone's clock is wrong: set date and time to automatic", 'النسخة غير موجودة في التخزين': 'The copy is not in the storage',
  'عنوان التخزين يجب أن يبدأ بـ https': 'The storage address must start with https', 'اسم الحاوية غير صحيح': 'The bucket name is wrong', 'أدخل مفتاح الوصول والمفتاح السري': 'Enter the AccessKey ID and Secret',
  'اكتب المنطقة (مثل me-central-1)، فلم تُعرف من عنوان التخزين': "Type the region (like me-central-1); it couldn't be read from the storage address",
  'تعذّر الوصول إلى التخزين من هذا المتصفح. تأكد من الإنترنت، ومن إعداد CORS في الحاوية لهذا الموقع.': "Couldn't reach the storage from this browser. Check the internet, and the bucket's CORS rule for this site.",
  'هذا الملف ليس نسخة سحابية من البرنامج': "This file isn't a cloud copy from the program", 'كلمة سر التشفير غير صحيحة، أو الملف تالف': 'The encryption passphrase is wrong, or the file is damaged',
  'النسخة لا تحتوي قاعدة بيانات صالحة': "The copy doesn't hold a valid database", 'الرمز غير صحيح: يبدأ بـ SALON-RC1.': 'The code is wrong: it starts with SALON-RC1.',
  'الرمز ناقص أو منسوخ بشكل خاطئ': 'The code is incomplete or copied wrongly', 'لا توجد نسخ في هذه الحاوية بعد': 'There are no copies in this bucket yet',
  'تغيّرت كلمة سر التشفير في جهاز المحل. اربط الجوال من جديد بكلمة السر الجديدة.': "The encryption passphrase changed on the shop's computer. Link the phone again with the new passphrase.",
  'غير متاح في نسخة الجوال': 'Not available on the phone', 'لم تُفتح بيانات المحل بعد': "The shop's data isn't open yet", 'اكتب كلمة سر التشفير': 'Type the encryption passphrase',
  'تم الاتصال، لكن لا توجد نسخ في هذه الحاوية بعد': 'Connected, but there are no copies in this bucket yet' });
P(/^تم الربط بـ (.+): آخر نسخة (.+)\. تُفتح البيانات…$/, (m) => `Linked to ${m[1]}: latest copy ${m[2]}. Opening the data…`);
P(/^رفض التخزين الطلب: (.+)$/, (m) => `The storage refused the request: ${m[1]}`);

/* «ملخص المبيعات» (1.4.7) */
I18N.add({ 'ملخص المبيعات': 'Sales summary', 'يُطبع على طابعة الفواتير. اليوم يظهر تلقائياً، ولأي يوم آخر غيّري «من» و«إلى».': 'Prints on the receipt printer. Today shows by default; for another day change «From» and «To».',
  'عدد الفواتير': 'Invoices' });

/* e-invoicing link (1.5.0) */
I18N.add({ 'الفوترة الإلكترونية (فاتورة)': 'E-invoicing (Fatoora)', 'أُرسلت مع ملاحظة': 'Sent with a remark', 'رفضتها الهيئة': 'Refused by ZATCA', 'قبل الربط': 'Before linking',
  'الجهاز مربوط بهيئة الزكاة، وكل فاتورة تُرسل تلقائياً خلال ثوانٍ من إصدارها.': 'This device is linked to ZATCA. Every invoice is sent automatically seconds after it is issued.',
  'الفواتير تُختم وتُحفظ هنا. بعد الربط برمز OTP تُرسل كل فاتورة للهيئة تلقائياً.': 'Invoices are sealed and kept here. After linking with an OTP, every invoice is sent to ZATCA automatically.',
  'إرسال الآن': 'Send now', 'حالة الربط': 'Link status', 'مربوط بالهيئة': 'Linked to ZATCA', 'بانتظار الربط': 'Waiting to be linked', 'يحتاج رمز OTP من بوابة فاتورة': 'Needs an OTP from the Fatoora portal',
  'أُرسلت': 'Sent', 'المهلة 24 ساعة من إصدار الفاتورة': 'Limit: 24 hours from issuing', 'بيانات المنشأة عند الهيئة': "The shop's data at ZATCA", 'تُكتب في كل فاتورة': 'Written in every invoice',
  'اسم المنشأة (كما في شهادة الضريبة)': 'Shop name (as on the VAT certificate)', 'الرقم الضريبي': 'VAT number', 'السجل التجاري': 'CR number', 'الشارع': 'Street', 'رقم المبنى': 'Building number', 'الحي': 'District', 'المدينة': 'City', 'الرمز البريدي': 'Postal code',
  'حفظ البيانات': 'Save data', 'خطوات الربط': 'Linking steps', 'بيانات المنشأة': 'Shop data', 'مكتملة.': 'Complete.', 'تجربة الربط': 'Rehearsal', 'تجربة': 'Try', 'ربط': 'Link', 'إعادة الربط': 'Link again',
  'على بيئة المحاكاة لدى الهيئة. لا تؤثر على الفواتير.': "On ZATCA's simulation environment. The invoices are not affected.", 'التشغيل الفعلي': 'Live use', 'الربط الفعلي': 'The real link',
  'البرنامج على البيانات التجريبية. من الإعدادات اضغط «بدء التشغيل الفعلي».': 'The program is on demo data. In Settings press “Start live use”.', 'البرنامج على البيانات الفعلية.': 'The program is on live data.',
  'تُرسل الفواتير تلقائياً. لا حاجة لأي خطوة.': 'Invoices are sent automatically. Nothing else to do.', 'برمز OTP من بوابة فاتورة. يتم مرة واحدة.': 'With an OTP from the Fatoora portal. Done once.',
  'الربط يقوم به المالك من جهاز المحل الرئيسي.': "The owner links from the shop's main device.", 'الربط يتم من الجهاز الرئيسي في المحل. هنا تظهر الحالة فقط.': "Linking is done on the shop's main device. This page only shows the status.", 'تُراجع من الجهاز الرئيسي.': 'Checked on the main device.',
  'ملاحظات الهيئة على الفواتير': "ZATCA's remarks on invoices", 'إعادة إرسال المرفوضة': 'Send the refused ones again', 'رد الهيئة': "ZATCA's answer", 'نجحت التجربة': 'The rehearsal passed', 'تم الربط بهيئة الزكاة': 'Linked to ZATCA', 'ملاحظات من الهيئة': 'Remarks from ZATCA',
  'لم يتغير شيء في فواتير المحل. الخطوة التالية هي الربط الفعلي.': "Nothing changed in the shop's invoices. The next step is the real link.",
  'من الآن تُرسل كل فاتورة للهيئة تلقائياً. الفواتير التي صدرت قبل الربط تبقى محفوظة ولا تُرسل.': 'From now on every invoice is sent to ZATCA automatically. Invoices issued before linking stay saved and are not sent.',
  'حُفظت بيانات المنشأة': 'Shop data saved', 'الربط الفعلي بهيئة الزكاة': 'The real link with ZATCA', 'رمز OTP (6 أرقام)': 'OTP (6 digits)', 'رمز OTP من 6 أرقام': 'The OTP has 6 digits', 'ابدأ التجربة': 'Start the rehearsal', 'اربط الآن': 'Link now', 'جارٍ الاتصال بالهيئة…': 'Contacting ZATCA…',
  'اكتب الرمز هنا مباشرة. صلاحيته ساعة واحدة.': 'Type the code here right away. It is valid for one hour.', 'لم تنجح تجربة الربط بعد.': 'The rehearsal has not passed yet.', 'الأفضل تجربتها أولاً.': 'Better to try it first.',
  'كل الفواتير وصلت للهيئة': 'All invoices reached ZATCA', 'ما زالت فواتير بانتظار الإرسال': 'Some invoices are still waiting', 'لا يوجد اتصال بالهيئة الآن. تأكد من الإنترنت.': 'No connection to ZATCA right now. Check the internet.',
  'رفضت الهيئة شهادة هذا الجهاز. أعد الربط برمز OTP جديد.': "ZATCA refused this device's certificate. Link again with a new OTP.", 'هذا الجهاز غير مربوط بهيئة الزكاة. اربطه برمز OTP جديد.': 'This device is not linked to ZATCA. Link it with a new OTP.',
  'شهادة هيئة الزكاة تنتهي قريباً. أعد الربط برمز OTP جديد.': 'The ZATCA certificate ends soon. Link again with a new OTP.', 'فواتير لم تصل لهيئة الزكاة منذ أكثر من 12 ساعة. المهلة 24 ساعة.': "Invoices haven't reached ZATCA for more than 12 hours. The limit is 24 hours." });
P(/^فواتير رفضتها هيئة الزكاة: (\d+)$/, (m) => `Invoices refused by ZATCA: ${m[1]}`); P(/^ينقص: (.+)$/, (m, t) => 'Missing: ' + m[1].split('، ').map(t).join(', '));
P(/^الهيئة لا تستقبل الآن \((\d+)\)\. سيعيد البرنامج المحاولة\.$/, (m) => `ZATCA isn't answering now (${m[1]}). The program will try again.`);
I18N.add({ 'اسم الشارع': 'street', 'رقم المبنى (4 أرقام)': 'building number (4 digits)', 'الرمز البريدي (5 أرقام)': 'postal code (5 digits)', 'الرقم الضريبي الصحيح (15 رقماً يبدأ وينتهي بـ 3)': 'the real VAT number (15 digits, starts and ends with 3)', 'رقم السجل التجاري الصحيح (10 أرقام)': 'the real CR number (10 digits)' });
P(/^منذ (\S+)(?: · الشهادة حتى (\S+))?$/, (m) => `since ${m[1]}${m[2] ? ` · certificate until ${m[2]}` : ''}`); P(/^آخر إرسال (.+)$/, (m) => `Last sent ${m[1]}`); P(/^نجحت (\d.+)\.$/, (m) => `Passed ${m[1]}.`);
P(/^قبل الربط: (\d+)$/, (m) => `Before linking: ${m[1]}`); P(/^لم تنجح: (.+)$/, (m, t) => `Failed: ${t(m[1])}`);
I18N.add({ 'لا مبيعات بعد': 'No sales yet' });
I18N.add({ 'التقرير اليومي للموظفات': 'Daily staff report', 'التقرير الشهري للموظفات': 'Monthly staff report', 'عدد الخدمات': 'Services', 'الخدمات': 'Services', 'الإيراد': 'Income', 'ملخص اليوم': "Today's summary",
  'مجموع الخدمات': 'Total services', 'مجموع الإيراد': 'Total income', 'هدايا مدفوعة مسبقاً': 'Prepaid gifts', 'منها منتجات': 'Of which products',
  'الأيام من 1 إلى آخر الشهر في الصفوف، والموظفات في الأعمدة. في كل خانة إيراد ذلك اليوم.': "Days of the month in rows, beauticians in columns. Each cell is that day's income." });
