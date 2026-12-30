const createPage = (title, eyebrow, description, points, extra = {}) => ({
  title, eyebrow, description, points, keywords: [],
  sections: [],
  ...extra,
});

export const contentPages = [
  createPage('Taxpayer services', 'SERVICES', 'Find a clear route through registration, filing, payment, refunds and taxpayer support.', [
    'Start with the task you need to complete and check the guidance and documents before visiting an official channel.',
    'Keep your tax records accurate and up to date. Use a verified URA channel for any real taxpayer account activity.',
    'Where a deadline or fee applies, confirm the current requirement directly with URA before acting.',
  ], { path: '/services', keywords: ['taxpayer', 'tin', 'registration', 'returns', 'payments'], sections: ['NIN as TIN and ERN transition', 'Registration and identity', 'Returns and payments', 'Support and resolution'] }),
  createPage('Get or update a Tax Identification Number', 'TAXPAYER SERVICES', 'Understand the TIN journey for an individual or a non-individual taxpayer.', [
    'Prepare the identity and supporting documents specified in the current URA guidance.',
    'Choose the correct application route for an individual, business or other non-individual entity.',
    'Use the official URA web portal or a verified service point to submit an application or update.',
  ], { path: '/services/tin', keywords: ['TIN', 'tax identification number', 'individual', 'business'], sections: ['NIN as TIN and ERN transition', 'Individual TIN', 'Non-individual TIN', 'Amend or update details'] }),
  createPage('Individual TIN registration', 'TAXPAYER SERVICES', 'Understand the individual registration route and the move to using NIN as the taxpayer identifier.', [
    'Check that your identity and taxpayer registration details are current and consistent with the information held by the relevant authority.',
    'URA’s published plan schedules full NIN-as-TIN rollout from January 2027. Confirm whether your registration update or login action is due now.',
    'The historic TIN record is retained; this concept does not collect identity numbers or change a taxpayer record.',
  ], { path: '/services/tin/individual', keywords: ['individual', 'NIN', 'identity', 'NIN as TIN'], caution: 'URA’s published transition plan is time-sensitive. Confirm the latest implementation position directly with URA.', officialUrl: 'https://ura.go.ug/en/nin-is-tin/', sourceLabel: 'URA · NIN is TIN', sourceChecked: '30 December 2026' }),
  createPage('Non-individual TIN registration', 'TAXPAYER SERVICES', 'Guidance for organisations and other entities seeking tax registration.', [
    'Identify the legal form of the organisation and gather its current registration evidence.',
    'Check which responsible-person and entity documents URA currently requires.',
    'Complete registration only through a verified URA channel. This concept does not collect entity data.',
  ], { path: '/services/tin/non-individual', keywords: ['company', 'organisation', 'entity', 'business'] }),
  createPage('Register for a tax obligation', 'TAXPAYER SERVICES', 'Understand how tax obligations relate to your circumstances and business activity.', [
    'Review the activities and circumstances that may create a tax obligation.',
    'Check the current registration criteria, supporting records and effective dates with URA.',
    'Request clarification before selecting an obligation where the correct treatment is uncertain.',
  ], { path: '/services/registration', keywords: ['registration', 'obligation', 'taxpayer'] }),
  createPage('File a tax return', 'TAXPAYER SERVICES', 'A structured overview of preparing, checking and filing a tax return.', [
    'Identify the correct return type and filing period.',
    'Reconcile supporting records before completing the return.',
    'Submit using the official URA portal and retain the acknowledgement for your records.',
  ], { path: '/services/file', keywords: ['file', 'return', 'declaration', 'deadline'] }),
  createPage('Make a tax payment', 'TAXPAYER SERVICES', 'Understand the payment journey and how to keep a reliable payment record.', [
    'Confirm the assessment, payment reference and amount on a verified URA channel.',
    'Use a payment method shown by URA and verify the final payment status.',
    'Retain your receipt. This prototype does not process or initiate payments.',
  ], { path: '/services/pay', keywords: ['pay', 'payment', 'receipt', 'bank'] }),
  createPage('Tax clearance certificate', 'TAXPAYER SERVICES', 'Learn about the purpose of a tax clearance certificate and the application route.', [
    'Confirm the current eligibility conditions and whether any outstanding obligations need attention.',
    'Review the supporting information required for the application.',
    'Apply through a verified URA channel and check the certificate status with URA.',
  ], { path: '/services/clearance', keywords: ['clearance', 'certificate', 'TCC'] }),
  createPage('Tax refunds', 'TAXPAYER SERVICES', 'Understand the high-level steps for a refund request and its supporting records.', [
    'Check that the basis for a refund is supported by the relevant records and tax law.',
    'Follow the current URA procedure for lodging and tracking a refund claim.',
    'Do not share bank details or taxpayer credentials with this demonstration.',
  ], { path: '/services/refunds', keywords: ['refund', 'claim', 'repayment'] }),
  createPage('Objections and appeals', 'TAXPAYER SERVICES', 'Understand the routes for challenging a tax decision and why the applicable notice, legal deadline and appeal forum matter.', [
    'Read the assessment or decision notice and identify its date, tax type, amount and legal basis.',
    'The time limit and procedure depend on the applicable law and the kind of decision. Do not rely on an old summary or assume a single objection period applies to every case.',
    'Gather the return, assessments, correspondence and supporting records, and seek qualified advice where a deadline or amount is disputed.',
    'Submit through the official URA process and retain the acknowledgement. Further appeal routes may involve the Tax Appeals Tribunal.',
  ], { path: '/services/objections', keywords: ['objection', 'appeal', 'dispute', 'assessment', 'Tax Appeals Tribunal'], sections: ['Tax refunds', 'Voluntary disclosure', 'Contact URA'], officialUrl: 'https://ura.go.ug/', sourceLabel: 'URA · Taxpayer dispute guidance' }),
  createPage('Tax agents and representatives', 'TAXPAYER SERVICES', 'Information for taxpayers who appoint a tax agent or authorised representative.', [
    'Confirm the agent is properly registered or authorised under the current requirements.',
    'Agree the scope of authority and keep control of your own account credentials.',
    'Use the official URA process to record or revoke representation.',
  ], { path: '/services/agents', keywords: ['agent', 'representative', 'authorisation'] }),
  createPage('Tax instalments', 'TAXPAYER SERVICES', 'A general introduction to instalment obligations and payment planning.', [
    'Check whether instalment payments apply to your taxpayer category and income circumstances.',
    'Confirm the current due dates, calculation method and applicable legal provisions.',
    'Keep a schedule of expected payments and reconcile them against official account records.',
  ], { path: '/services/instalments', keywords: ['instalment', 'advance tax', 'payment plan'] }),
  createPage('Tax exemptions and incentives', 'TAXPAYER SERVICES', 'Find out how to assess whether an exemption or incentive may apply.', [
    'Identify the specific exemption or incentive in the relevant law or current URA guidance.',
    'Review the eligibility criteria, evidence and any approval process.',
    'Do not assume an exemption applies until it is confirmed by the relevant authority.',
  ], { path: '/services/exemptions', keywords: ['exemption', 'incentive', 'relief'] }),
  createPage('Taxpayer charter and service standards', 'TAXPAYER SERVICES', 'A plain-language guide to service expectations, responsibilities and channels for assistance.', [
    'Treat taxpayers and staff with respect and provide accurate information.',
    'Keep records and meet obligations that apply to your circumstances.',
    'Raise service concerns using verified URA feedback and complaint channels.',
  ], { path: '/services/charter', keywords: ['charter', 'service standards', 'rights', 'responsibilities'] }),
  createPage('Frequently asked questions', 'HELP CENTRE', 'Answers to common questions about tax registration, returns, payments and support.', [
    'For a personal account question, use a verified URA service channel rather than sharing private details here.',
    'For a general question, search this concept or explore the relevant tax and service pages.',
    'Where guidance conflicts with current legislation or official notices, the current law and official URA guidance take precedence.',
  ], { path: '/services/faqs', keywords: ['faq', 'help', 'support'] }),

  createPage('Domestic taxes', 'TAXES', 'Explore domestic tax types, taxpayer responsibilities and practical guidance.', [
    'Review the tax type that best matches your activity and circumstances.',
    'Check current rates, thresholds, exemptions and filing dates in official legislation and URA guidance.',
    'Use the calculators on this concept as illustrations only, not as assessments or tax advice.',
  ], { path: '/taxes', keywords: ['domestic', 'tax', 'income', 'VAT'], sections: ['Income taxes', 'Consumption taxes', 'Rental and other obligations'] }),
  createPage('Income tax', 'DOMESTIC TAXES', 'An overview of income tax concepts for individuals and businesses.', [
    'Identify the income category and taxpayer type before assessing the applicable rules.',
    'Keep source records, deductions and supporting documents for the relevant tax period.',
    'Confirm current filing, withholding and payment obligations with URA.',
  ], { path: '/taxes/income', keywords: ['income', 'individual', 'business'] }),
  createPage('Pay As You Earn (PAYE)', 'DOMESTIC TAXES', 'An overview of employer withholding obligations and the FY 2026/27 resident employee tax bands.', [
    'Employers deduct PAYE from taxable monthly employment income and account for it through the relevant return and payment process.',
    'URA’s revised resident bands took effect on 1 July 2026. The monthly bands are progressive: nil up to UGX 335,000; then 20%, 25% and 30% across the next bands; an additional 10% applies to the portion above UGX 10,000,000.',
    'These are resident employee bands. Non-resident employees have a different schedule, and payroll calculations must use the current URA return and tax rules.',
  ], { path: '/taxes/paye', keywords: ['PAYE', 'employment', 'payroll', 'withholding', 'FY 2026/27', 'resident bands'], officialUrl: 'https://ura.go.ug/en/changes-to-paye-return-form-following-the-income-tax-amendment-act-2026/', sourceLabel: 'URA · Revised PAYE bands for FY 2026/27', sourceChecked: '30 December 2026' }),
  createPage('Corporate income tax', 'DOMESTIC TAXES', 'A general overview of company income tax and associated compliance duties.', [
    'Determine the applicable tax residence, entity type and income period.',
    'URA’s current guidance confirms a 30% corporate income tax rate on chargeable income. Check the relevant law for incentives, special regimes and exceptions before applying it.',
    'Keep financial statements, adjustments and supporting records ready for the return.',
  ], { path: '/taxes/corporate', keywords: ['corporate', 'company', 'business income'], officialUrl: 'https://ura.go.ug/en/ask-ura-commissioner-general-30/', sourceLabel: 'URA · Corporate income tax clarification', sourceChecked: '30 December 2026' }),
  createPage('Value Added Tax (VAT)', 'DOMESTIC TAXES', 'Understand VAT registration, taxable supplies, invoices and return obligations.', [
    'Check whether your business meets the current VAT registration requirements and which supplies are taxable, zero-rated or exempt.',
    'URA’s FY 2026/27 guide lists 18% for standard-rated supplies and 0% for zero-rated supplies. The schedules in the VAT Act define exemptions and zero-rated categories.',
    'VAT-registered taxpayers must issue fiscalised e-invoices or e-receipts through EFRIS. Check the official guide for registration, records and return treatment.',
  ], { path: '/taxes/vat', keywords: ['VAT', 'value added tax', 'EFRIS', 'invoice', '18 percent', 'zero-rated', 'exempt'], officialUrl: 'https://ura.go.ug/wp-content/uploads/2026/11/VALUE-ADDED-TAX-FY-2026-27ENG-2.pdf', sourceLabel: 'URA · Value Added Tax Guide FY 2026/27', sourceChecked: '30 December 2026' }),
  createPage('Rental income tax', 'DOMESTIC TAXES', 'Understand rental-income declarations, taxpayer categories, records and EFRIS requirements for property owners.', [
    'For resident individuals, URA’s FY 2026/27 guide describes a UGX 2,820,000 annual threshold and 12% tax on the excess. No other individual deductions are allowed under that calculation.',
    'Companies and other non-individuals use a different calculation. URA’s current guidance describes 30% tax and an allowance for qualifying rental expenses, subject to evidence and the applicable limit.',
    'URA identifies real-estate activities among the sectors required to use EFRIS. Check the current guide for registration, receipt, record and any applicable exception requirements.',
    'Keep lease agreements, bank records, ownership documents and EFRIS receipts or invoices for income and eligible expenses.',
  ], { path: '/taxes/rental', keywords: ['rental', 'property', 'landlord', 'rental income tax', 'EFRIS', 'FY 2026/27'], officialUrl: 'https://ura.go.ug/storage/2026/11/RENTAL-INCOME-TAX-2026-27-2.pdf', sourceLabel: 'URA · Rental Income Tax Guide FY 2026/27', sourceChecked: '30 December 2026' }),
  createPage('Excise duty', 'DOMESTIC TAXES', 'A plain-language introduction to excise duty and product-specific requirements.', [
    'Check whether the product or activity is subject to excise duty under the current schedules.',
    'Review licensing, production, reporting and payment obligations for the specific category.',
    'Do not rely on a general summary where product-specific law or amendments apply.',
  ], { path: '/taxes/excise', keywords: ['excise', 'goods', 'duty'] }),
  createPage('Illustrative tax calculators', 'TOOLS', 'Simple demonstration calculations that explain tax arithmetic without assessing a real taxpayer.', [
    'The VAT calculator uses the published FY 2026/27 standard rate of 18% as its starting example. The user must still identify whether a supply is standard-rated, zero-rated or exempt.',
    'No taxpayer data is stored or transmitted. Calculations run locally in your browser.',
    'Always confirm the applicable rate, tax treatment and rounding rules with current official guidance.',
  ], { path: '/taxes/calculators', keywords: ['calculator', 'VAT', 'estimate'], calculator: true, caution: 'Illustrative only. This calculator is not an official URA tool and is not tax advice.' }),

  createPage('Customs and trade', 'CUSTOMS', 'Guidance for businesses and individuals moving goods into, out of and through Uganda.', [
    'Confirm the tariff classification, customs value, origin and procedure before moving goods.',
    'Check current forms, permits, taxes and documentary requirements for the specific goods.',
    'Use a licensed customs agent where required and verify any payment through official channels.',
  ], { path: '/customs', keywords: ['customs', 'import', 'export', 'trade'], sections: ['Import and export', 'Uganda Electronic Single Window (UESW)', 'Customs valuation', 'Transit and warehousing'] }),
  createPage('Importing goods into Uganda', 'CUSTOMS', 'A high-level checklist for planning an import consignment.', [
    'Establish the correct tariff classification, customs value and country of origin.',
    'Check whether permits, standards approvals or restricted-goods controls apply.',
    'Prepare the commercial invoice, transport documents and other supporting evidence required for the selected procedure.',
    'This concept does not calculate official duties or lodge a customs declaration.',
  ], { path: '/customs/import', keywords: ['import', 'goods', 'declaration', 'tariff'] }),
  createPage('Exporting goods from Uganda', 'CUSTOMS', 'A checklist for understanding export documentation and customs processes.', [
    'Check the destination-country import requirements as well as Uganda’s export controls.',
    'Confirm classification, origin evidence, permits and any product-specific requirements.',
    'Use current URA guidance and the relevant border or customs process for the shipment.',
  ], { path: '/customs/export', keywords: ['export', 'origin', 'shipment'] }),
  createPage('Customs agents', 'CUSTOMS', 'Understand the role of a customs agent and how to check authorisation.', [
    'Check the current licensing and registration status of the agent before appointing them.',
    'Agree in writing on the scope of representation, fees and document handling.',
    'Keep copies of declarations and receipts and review the information submitted on your behalf.',
  ], { path: '/customs/agents', keywords: ['agent', 'clearing', 'forwarding'] }),
  createPage('Warehousing and transit', 'CUSTOMS', 'Understand customs-controlled warehousing, transit and related movement procedures.', [
    'Confirm the customs procedure and any bond, guarantee or reporting requirement.',
    'Track goods movements and keep the supporting transport and customs records.',
    'Check the current rules for approved facilities, time limits and discharge of procedure.',
  ], { path: '/customs/warehousing', keywords: ['warehouse', 'transit', 'bond'] }),
  createPage('Authorised Economic Operator (AEO)', 'CUSTOMS', 'An introduction to trusted-trader facilitation and AEO programme concepts.', [
    'Review the current eligibility conditions and compliance history requirements.',
    'Understand the validation, monitoring and benefit framework before applying.',
    'Confirm the current programme scope and application process directly with URA.',
  ], { path: '/customs/aeo', keywords: ['AEO', 'authorised economic operator', 'trusted trader'] }),
  createPage('Regional Electronic Cargo Tracking System (RECTS)', 'CUSTOMS', 'Understand the purpose of electronic cargo tracking for selected transit movements.', [
    'Check whether the consignment and route fall within the current tracking requirements.',
    'Follow the official instructions for sealing, tracking and reporting exceptions.',
    'Do not use this concept to register cargo or request operational support.',
  ], { path: '/customs/rects', keywords: ['RECTS', 'cargo', 'tracking'] }),
  createPage('Single Customs Territory (SCT)', 'CUSTOMS', 'A concise introduction to coordinated customs processes within the East African Community.', [
    'Check which SCT procedures apply to the goods, route and declaration type.',
    'Confirm the current documentation and destination-country requirements.',
    'For operational questions, consult the relevant customs authority or official URA support channel.',
  ], { path: '/customs/sct', keywords: ['SCT', 'single customs territory', 'EAC'] }),
  createPage('One Stop Border Posts (OSBP)', 'CUSTOMS', 'Understand the coordinated border processing model and traveller or trader preparation.', [
    'Check operating arrangements and documentary requirements at the selected border crossing.',
    'Prepare permits, identity and transport documentation as required for the journey.',
    'Official border arrangements may change; verify before travel or dispatch.',
  ], { path: '/customs/osbp', keywords: ['OSBP', 'border', 'crossing'] }),
  createPage('Customs exemptions', 'CUSTOMS', 'An introduction to goods that may qualify for customs relief under specific legal provisions.', [
    'Identify the exact exemption provision and the goods or person category it covers.',
    'Check eligibility, approval requirements and restrictions on subsequent use or transfer.',
    'Obtain confirmation from URA before importing goods on an exemption basis.',
  ], { path: '/customs/exemptions', keywords: ['customs exemption', 'relief', 'duty'] }),
  createPage('Customs offences and enforcement', 'CUSTOMS', 'Understand the importance of accurate declarations and compliance with customs law.', [
    'Provide complete and accurate information for customs declarations.',
    'Keep documents and cooperate with lawful verification and audit processes.',
    'For penalties or enforcement questions, consult the current law and obtain qualified advice.',
  ], { path: '/customs/offences', keywords: ['offence', 'penalty', 'enforcement'] }),
  createPage('Public customs auctions', 'CUSTOMS', 'General information about auction notices and how to verify a genuine public process.', [
    'Treat auction notices as time-sensitive and verify them through official URA channels.',
    'Review the auction conditions, inspection arrangements and payment instructions before participating.',
    'Never send money to a personal account or rely on an unverified social-media notice.',
  ], { path: '/customs/auctions', keywords: ['auction', 'goods', 'notice'] }),
  createPage('Border stations and customs offices', 'CUSTOMS', 'Find the information you need before contacting or visiting a customs service point.', [
    'Confirm the specific station, available service and current operating hours before travel.',
    'Carry the original and supporting documents required for the customs procedure.',
    'This concept does not contain a verified live directory or real-time queue information.',
  ], { path: '/customs/border-stations', keywords: ['border station', 'office', 'customs office'] }),
  createPage('Customs forms and documents', 'CUSTOMS', 'Understand the types of documents commonly associated with import, export and transit.', [
    'Choose the form that matches the customs procedure and goods category.',
    'Use only current versions issued or accepted by the relevant authority.',
    'Do not treat sample layouts or draft forms in this concept as filing documents.',
  ], { path: '/customs/forms', keywords: ['form', 'document', 'download'] }),

  createPage('Digital services', 'DIGITAL', 'Explore digital channels that the project brief identifies as part of the URA service ecosystem.', [
    'Use the verified official service address before entering credentials or taxpayer information.',
    'Protect your passwords and never share one-time codes with another person.',
    'Every interactive element in this concept is a local demonstration; it does not connect to URA systems.',
  ], { path: '/digital', keywords: ['digital', 'online', 'portal', 'e-services'], sections: ['Online taxpayer services', 'Invoicing and compliance', 'Assisted digital channels'] }),
  createPage('URA web portal', 'DIGITAL SERVICES', 'A concept preview of the sort of dashboard a taxpayer might use to navigate services.', [
    'This preview contains synthetic sample labels only and does not connect to a taxpayer account.',
    'Do not enter a TIN, NIN, password, card number or other private information.',
    'For real transactions, navigate independently to a verified official URA address.',
  ], { path: '/digital/portal', keywords: ['web portal', 'dashboard', 'account'], portal: true, caution: 'Demo mode only. No real login or account access is available.' }),
  createPage('Electronic Fiscal Receipting and Invoicing Solution (EFRIS)', 'DIGITAL SERVICES', 'Understand EFRIS obligations, supported platforms, integration options and fiscal document verification.', [
    'URA requires VAT-registered taxpayers to use EFRIS and has also gazetted designated sectors in which some non-VAT businesses must use it. Check the current sector list and any published exceptions.',
    'Available options include the URA web portal, mobile app, desktop client, Electronic Fiscal Devices and system-to-system integration for businesses with an existing billing or accounting system.',
    'URA states that supported non-web platforms can work offline for up to five days before synchronising. The web-portal option requires an internet connection.',
    'Fiscal documents include an FDN, verification code and QR code. Customers can validate an e-invoice or e-receipt through the EFRIS app or web validation facility.',
  ], { path: '/digital/efris', keywords: ['EFRIS', 'invoice', 'receipt', 'fiscal', 'e-invoicing', 'e-receipts', 'API integration', 'system to system'], sections: ['Digital services', 'VAT', 'Taxpayer support'], officialUrl: 'https://ura.go.ug/en/efris/', sourceLabel: 'URA · EFRIS service guidance', sourceChecked: '30 December 2026' }),
  createPage('AskURA', 'DIGITAL SERVICES', 'Information about digital self-service and taxpayer assistance.', [
    'Prepare a short description of the issue without including passwords or unnecessary identity information.',
    'Use the contact route published on the verified official URA website.',
    'This concept does not operate a live chatbot or support queue.',
  ], { path: '/digital/askura', keywords: ['AskURA', 'help', 'support', 'chatbot'] }),
  createPage('URA USSD services', 'DIGITAL SERVICES', 'A guide to checking official mobile self-service options.', [
    'Confirm the current USSD code and available services from an official URA communication.',
    'Never disclose your PIN or one-time password to someone claiming to provide support.',
    'No USSD request is sent from this demonstration.',
  ], { path: '/digital/ussd', keywords: ['USSD', 'mobile', 'phone'] }),
  createPage('URA TouchPoint CRM', 'DIGITAL SERVICES', 'An overview of assisted service and customer relationship management concepts.', [
    'Use the official contact channel for enquiries, feedback and service follow-up.',
    'Record reference numbers provided through verified URA channels.',
    'This concept has no connection to URA’s CRM or customer records.',
  ], { path: '/digital/touchpoint', keywords: ['TouchPoint', 'CRM', 'feedback'] }),
  createPage('Tujenge Bus mobile tax office', 'DIGITAL SERVICES', 'An overview of mobile taxpayer outreach and service delivery.', [
    'Check official announcements for confirmed outreach dates, places and services.',
    'Carry only the documents required for the service you intend to request.',
    'This concept does not publish a live schedule or guarantee availability.',
  ], { path: '/digital/tujenge-bus', keywords: ['Tujenge', 'mobile tax office', 'outreach'] }),

  createPage('Tax education and learning', 'LEARN', 'Build confidence with tax concepts, practical guides and official learning resources.', [
    'Start with the relevant tax topic and read the requirements for your taxpayer category.',
    'Use examples to understand concepts, then check official guidance before taking action.',
    'Where information is time-sensitive, look for the publication date and current legal reference.',
  ], { path: '/learn', keywords: ['education', 'learning', 'tax literacy'], sections: ['Learn the basics', 'Guides and publications', 'Forms and downloads'] }),
  createPage('Guides and publications', 'LEARN', 'A catalogue structure for guides, annual reports and publications.', [
    'Publication titles and document versions must be verified before they are uploaded here.',
    'Prefer accessible HTML summaries and tagged PDF files where downloads are necessary.',
    'Do not treat an undated file as current tax guidance.',
  ], { path: '/learn/publications', keywords: ['publication', 'annual report', 'guide', 'research'] }),
  createPage('Forms and downloads', 'LEARN', 'Find a structured route to official forms, templates and downloadable guidance.', [
    'Use only forms issued through verified official URA channels.',
    'Check the revision date and instructions before completing a form.',
    'This concept does not provide official filing documents or collect completed forms.',
  ], { path: '/learn/downloads', keywords: ['download', 'forms', 'template'] }),
  createPage('Media centre and public notices', 'MEDIA', 'A structured hub for verified announcements, public notices and media information.', [
    'Every notice should carry a publication date, source and a clear expiry or supersession status where applicable.',
    'Public notices on a concept site are illustrative and should never be treated as official instructions.',
    'Use the verified URA website for current statements and announcements.',
  ], { path: '/media', keywords: ['media', 'notice', 'press release', 'announcement'], illustrative: true }),
  createPage('Tenders and procurement', 'PROCUREMENT', 'A navigable concept for procurement notices, document requirements and supplier information.', [
    'Tender notices must be published only after verification by the responsible procurement office.',
    'Include the tender reference, issue date, deadline, eligibility and official submission channel.',
    'No live tender is advertised by this demonstration.',
  ], { path: '/tenders', keywords: ['tender', 'procurement', 'supplier'], illustrative: true }),
  createPage('Careers at URA', 'CAREERS', 'A concept page for career information, recruitment notices and applicant guidance.', [
    'Recruitment information should be linked only from verified official URA announcements.',
    'A genuine job notice should state the role, requirements, closing date and application route.',
    'This page does not advertise live vacancies or accept applications.',
  ], { path: '/careers', keywords: ['career', 'jobs', 'vacancies'], illustrative: true }),

  createPage('Taxman blog', 'LEARN', 'A content hub concept for tax explainers, taxpayer stories and practical learning articles.', [
    'Only articles approved for publication should appear in this hub, with author, publication date and review date.',
    'Tax explanations should link to current official guidance and clearly identify when a rule applies.',
    'This prototype contains no imported or copied blog articles.',
  ], { path: '/learn/taxman-blog', keywords: ['Taxman', 'blog', 'tax education', 'articles'] }),
  createPage('About Uganda Revenue Authority', 'ABOUT', 'Learn about the mandate, vision, mission and values supplied for this concept.', [
    'Mandate: To assess, collect and account for Central Government Tax Revenue (including Non-Tax Revenues) and to provide advice to the government on matters of policy relating to all revenue sources.',
    'Vision: A transformational revenue service for Uganda’s economic independence.',
    'Mission: Mobilize Revenue for National Development in a Transparent and Efficient manner.',
    'Tagline: Developing Uganda Together. Values: Patriotism, Integrity and Professionalism.',
  ], { path: '/about', keywords: ['mandate', 'vision', 'mission', 'values'], sections: ['Our mandate', 'Our vision and mission', 'Our values'] }),
  createPage('Leadership, structure and departments', 'ABOUT', 'A transparent outline of organisational functions without inventing names or office holders.', [
    'The supplied brief identifies Domestic Taxes, Customs, Taxpayer Services, Public and Corporate Affairs, Tax Investigation, Legal, IT, HR, Finance, Internal Audit and Procurement functions.',
    'Names, titles, reporting lines and leadership biographies should be added only from current approved URA material.',
    'This concept intentionally avoids fabricated leadership profiles.',
  ], { path: '/about/structure', keywords: ['leadership', 'department', 'structure', 'governance'] }),
  createPage('Service centres', 'ABOUT', 'Information architecture for a verified directory of service centres and offices.', [
    'Only verified office names, physical addresses, operating hours and services should be published.',
    'The public contact page lists Plot M193/M194, Nakawa Industrial Area, P.O. Box 7279, Kampala.',
    'Confirm current office access, opening hours and service availability before visiting.',
  ], { path: '/about/service-centres', keywords: ['service centre', 'office', 'Nakawa', 'Kampala'] }),
  createPage('Contact URA', 'CONTACT', 'Public contact details checked against the official URA contact page on 30 December 2026. Verify again before use.', [
    'Toll-free: 0800 117 000 / 0800 217 000',
    'Telephone: 0417 444 602 / 0417 444 603',
    'WhatsApp: 0772 140 000',
    'Email: services@ura.go.ug',
    'Address: Plot M193/M194, Nakawa Industrial Area; P.O. Box 7279, Kampala.',
  ], { path: '/contact', keywords: ['contact', 'telephone', 'WhatsApp', 'email', 'address'], contact: true, caution: 'The published contact details were checked against URA’s official contact page on 30 December 2026. Contact channels can change; verify again before use.' }),
  createPage('Whistleblowing and reporting concerns', 'INTEGRITY', 'Understand safe reporting principles and how to seek the current official reporting channel.', [
    'Use only the verified reporting channel published by URA or the appropriate public authority.',
    'Provide factual information and retain any reference provided by the official channel.',
    'Do not disclose sensitive personal details in this prototype. No report is sent or stored here.',
  ], { path: '/whistleblowing', keywords: ['whistleblowing', 'integrity', 'report', 'complaint'] }),

  createPage('Legal information', 'LEGAL', 'Browse the privacy, accessibility, disclaimer and information-governance pages included in this concept.', [
    'This site is an independent demonstration and does not provide official URA legal notices or policies.',
    'Review the relevant privacy, terms, cookies, accessibility and disclaimer pages before using this concept.',
    'Current legislation and formally approved URA policies take precedence over this prototype.',
  ], { path: '/legal', keywords: ['legal', 'privacy', 'terms', 'accessibility'], sections: ['Privacy and data protection', 'Terms and permitted use', 'Accessibility and copyright', 'Whistleblowing and access to information'] }),
  createPage('Privacy notice', 'LEGAL', 'This concept stores only local interface preferences and has no backend or account system.', [
    'No taxpayer profile, TIN, NIN, password, payment-card data or transaction record is collected by this concept.',
    'Language, accessibility and consent preferences may be stored in your browser local storage.',
    'No advertising or analytics tracker is installed. Clearing your browser storage removes saved preferences.',
  ], { path: '/legal/privacy', keywords: ['privacy', 'data protection', 'personal data'] }),
  createPage('Terms of use', 'LEGAL', 'Terms for using this independent demonstration interface.', [
    'This is a non-official concept redesign and is not operated, endorsed or approved by URA.',
    'Content is illustrative, may be incomplete or outdated and is not legal, tax or financial advice.',
    'Do not submit confidential, personal, taxpayer or payment information through this site.',
  ], { path: '/legal/terms', keywords: ['terms', 'conditions', 'use'] }),
  createPage('Cookie and local storage notice', 'LEGAL', 'A transparent explanation of the small amount of browser storage used by this prototype.', [
    'Essential local storage remembers language, display preferences and your consent choice.',
    'The current build does not run analytics, marketing pixels or advertising cookies.',
    'You can clear local storage through your browser settings at any time.',
  ], { path: '/legal/cookies', keywords: ['cookies', 'local storage', 'consent'] }),
  createPage('Accessibility statement', 'LEGAL', 'Accessibility is treated as a core requirement for this concept, not a separate add-on.', [
    'The interface is designed for keyboard access, visible focus, semantic structure and responsive zoom.',
    'Colour is not the only way information is conveyed. Motion can be reduced and text can be enlarged.',
    'A full WCAG 2.2 AA audit with assistive technology and representative users is still required before any public launch.',
  ], { path: '/legal/accessibility', keywords: ['accessibility', 'WCAG', 'screen reader'] }),
  createPage('Copyright and permitted use', 'LEGAL', 'The concept uses original interface code and text and does not recreate protected official insignia.', [
    'Official URA marks, the Uganda Coat of Arms and National Flag are not included in this build.',
    'Authentic protected assets should be used only when supplied with appropriate written permission and without alteration.',
    'Written URA permission is required before representing this concept as an authorised implementation or publicly launching it under URA branding.',
  ], { path: '/legal/copyright', keywords: ['copyright', 'logo', 'coat of arms', 'permission'] }),
  createPage('Demonstration disclaimer', 'LEGAL', 'A clear explanation of what this concept is, and what it is not.', [
    'This website is an independent concept redesign for demonstration and evaluation only.',
    'It is not the official URA website and does not represent, speak for or transact on behalf of Uganda Revenue Authority.',
    'No live URA APIs, payment services, taxpayer accounts or backend databases are connected.',
    'For real services, independently navigate to an official URA address and verify it before entering information.',
  ], { path: '/legal/disclaimer', keywords: ['disclaimer', 'not official', 'demonstration'] }),
  createPage('Data protection', 'LEGAL', 'Privacy-first design principles for a demonstration with no collection of taxpayer data.', [
    'Avoid collecting data that the interface does not need.',
    'Never enter or upload real taxpayer identity, account credentials or payment information.',
    'A production service would require a formal data-protection assessment, lawful basis, security controls and approved governance.',
  ], { path: '/legal/data-protection', keywords: ['data protection', 'privacy', 'security'] }),
  createPage('Whistleblowing policy information', 'LEGAL', 'A policy information placeholder that does not accept disclosures or reports.', [
    'The current approved URA policy and reporting mechanism must be supplied and verified before publication.',
    'Do not submit sensitive allegations or identifying information through this concept.',
    'A public version must describe confidentiality limits and safe escalation routes accurately.',
  ], { path: '/legal/whistleblowing', keywords: ['whistleblowing', 'policy', 'reporting'] }),
  createPage('Access to information', 'LEGAL', 'Information about responsible public access and the need to use current official request procedures.', [
    'The current legal basis, designated contact and request procedure must be confirmed before publication.',
    'Do not submit an information request through this demonstration.',
    'A production page should explain the process, response expectations, exemptions and review options.',
  ], { path: '/legal/access-to-information', keywords: ['access to information', 'public records'] }),

  createPage('NIN as TIN and business identifier transition', 'TAXPAYER IDENTIFICATION', 'Understand URA’s move to NIN for individual taxpayers and its published BRN/ERN guidance for non-individual entities.', [
    'URA’s current NIN-as-TIN page says individuals use NIN for tax identification. The published implementation plan schedules full online-login rollout from January 2027.',
    'For companies, trusts and partnerships, URA’s NIN-as-TIN page refers to a URSB-issued Business Registration Number (BRN), while its rollout material also uses ERN for non-individual login. Confirm the exact identifier shown for your entity in the current official portal; do not assume BRN and ERN labels are interchangeable.',
    'URA says historic TIN records are retained. Check that registration, contact and business details are current before starting an online transaction.',
    'Non-citizens may follow a different identifier route. Confirm the current requirements with URA rather than assuming the local NIN process applies.',
    'This concept does not collect or verify identity numbers. Complete updates only through a verified URA channel.',
  ], { path: '/services/nin-as-tin', keywords: ['NIN as TIN', 'BRN', 'ERN', 'NIN', 'taxpayer identity', 'January 2027', 'identity transition'], sections: ['Individual TIN registration', 'Non-individual TIN registration', 'Track an application'], officialUrl: 'https://ura.go.ug/en/nin-is-tin/', sourceLabel: 'URA · NIN is TIN', sourceChecked: '30 December 2026' }),
  createPage('Instant TIN application', 'TAXPAYER SERVICES', 'Find the official route for starting a taxpayer registration application and preparing the information needed before you begin.', [
    'Select the correct applicant category before opening the registration service.',
    'Prepare the current identity, entity and contact details required by URA for the selected category.',
    'Submit only through the official URA portal and keep the application reference for follow-up.',
  ], { path: '/services/instant-tin', keywords: ['instant TIN', 'TIN application', 'tax registration'], sections: ['Individual TIN registration', 'Non-individual TIN registration', 'Track an application'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Track a registration application', 'TAXPAYER SERVICES', 'Understand how to follow up on a submitted URA registration or service application using its official reference.', [
    'Keep the acknowledgement or application reference issued when the request was submitted.',
    'Use the status-tracking option in the official URA portal and enter the reference only on the verified government domain.',
    'If the status is unclear or the reference is unavailable, contact URA through its published support channels.',
  ], { path: '/services/track-application', keywords: ['track application', 'application status', 'TIN status'], sections: ['Get or update a TIN', 'Contact URA', 'Client Service Charter'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Non-resident digital service providers', 'TAXPAYER SERVICES', 'A starting point for non-resident businesses supplying digital services to customers in Uganda.', [
    'Confirm whether the business and services fall within the current Uganda tax registration rules for non-resident digital service providers.',
    'Review the current registration, return and payment instructions published by URA for the relevant tax period.',
    'Keep the evidence of registration and filings. Do not rely on this concept for a tax-residence or liability determination.',
  ], { path: '/services/non-resident-digital-service-providers', keywords: ['non-resident digital service providers', 'digital services tax', 'foreign supplier', 'international business'], sections: ['Income tax', 'Register for a tax obligation', 'File a tax return'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Voluntary disclosure', 'TAXPAYER SERVICES', 'Understand the purpose of voluntary disclosure and the need to use URA’s current process before correcting a tax position.', [
    'Identify the tax period, return or transaction that may require correction and gather the supporting records.',
    'Read the current eligibility conditions, disclosure steps and consequences published by URA before making a submission.',
    'Use the official portal or contact a qualified tax adviser where the facts or legal position are uncertain.',
  ], { path: '/services/voluntary-disclosure', keywords: ['voluntary disclosure', 'correct return', 'tax compliance', 'taxpayer disclosure'], sections: ['File a tax return', 'Objections and appeals', 'Contact URA'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Motor vehicle registration and transfers: the correct agency', 'PUBLIC SERVICE ROUTING', 'Motor vehicle registration and ownership transfers are no longer handled by URA. Use the responsible Ministry of Works and Transport licensing office for these services.', [
    'URA states that motor vehicle registration and ownership transfers moved to the Licensing Office under the Ministry of Works and Transport.',
    'For the contact route published by URA, call the Chief Licensing Officer at 0200 420000 and confirm the current requirements before visiting.',
    'Use URA only for a separate tax matter that remains within its mandate. Do not follow an old URA link for vehicle registration.',
  ], { path: '/services/motor-vehicle', keywords: ['motor vehicle registration', 'vehicle ownership transfer', 'licensing office', 'Ministry of Works and Transport'], sections: ['Contact URA', 'Verify the official website'], officialUrl: 'https://ura.go.ug/en/ask-ura-commissioner-general-34/', sourceLabel: 'URA · Ask the Commissioner General 34', sourceChecked: '30 December 2026' }),
  createPage('Stamp duty', 'DOMESTIC TAXES', 'An introduction to stamp duty and the need to identify the instrument, transaction and applicable legal treatment.', [
    'Identify the document or instrument and the transaction for which stamping is required.',
    'Check the current Stamp Duty Act, applicable rate or fixed duty, exemptions and submission process.',
    'Use the official URA payment and stamping channels and retain the acknowledgement.',
  ], { path: '/taxes/stamp-duty', keywords: ['stamp duty', 'instrument', 'property transfer', 'agreement'], sections: ['Tax exemptions and incentives', 'Make a tax payment', 'Contact URA'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Digital Tax Stamps (DTS)', 'DOMESTIC TAXES', 'Understand the role of digital tax stamps and where manufacturers and importers can find current URA guidance.', [
    'Check whether the product category is covered by the current Digital Tax Stamp requirements.',
    'Review the official registration, ordering, affixing, activation and reporting instructions for the product and premises.',
    'Keep the transaction and stock records needed to reconcile stamps with goods released or sold.',
  ], { path: '/taxes/digital-tax-stamps', keywords: ['Digital Tax Stamps', 'DTS', 'tax stamps', 'excise goods', 'stamps activation'], sections: ['Excise duty', 'File a tax return', 'Contact URA'], officialUrl: 'https://ura.go.ug/en/domestic-taxes/dts-digital-tax-stamps/', sourceLabel: 'URA · Digital Tax Stamps', sourceChecked: '30 December 2026' }),
  createPage('Tax incentives and exemptions', 'DOMESTIC TAXES', 'Explore the different tax incentive and exemption routes, while checking the specific legal conditions that apply to the applicant and activity.', [
    'Identify the exact incentive, exemption or relief provision and the taxpayer or investment category it covers.',
    'Check the eligibility criteria, evidence, approval process, validity period and ongoing compliance duties.',
    'Obtain confirmation from URA before applying an incentive to a return, import or transaction.',
  ], { path: '/taxes/incentives', keywords: ['tax incentives', 'tax exemption', 'investment guide', 'withholding tax exemption', 'tax holiday'], sections: ['Tax exemptions and incentives', 'Customs exemptions', 'Contact URA'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Uganda Electronic Single Window (UESW)', 'CUSTOMS · TRADE FACILITATION', 'Understand how the Uganda Electronic Single Window brings import, export and transit documentation into a shared trade-processing route.', [
    'Identify the goods movement and the regulatory agencies whose permits or certificates are required.',
    'Use the official UESW process to lodge the relevant standardized information and supporting documents at the designated point.',
    'Follow the application and agency responses through the official system. This concept does not submit trade declarations or permits.',
  ], { path: '/customs/uesw', keywords: ['Uganda Electronic Single Window', 'UESW', 'single window', 'trade permits', 'import export transit'], sections: ['Importing goods into Uganda', 'Exporting goods from Uganda', 'Single Customs Territory'], officialUrl: 'https://ura.go.ug/en/uesw/', sourceLabel: 'URA · Uganda Electronic Single Window', sourceChecked: '30 December 2026' }),
  createPage('Customs valuation', 'CUSTOMS', 'Understand why customs value matters and which supporting commercial documents may be needed for an import declaration.', [
    'Establish the transaction details and the valuation method applicable under the current customs rules.',
    'Gather the commercial invoice, freight, insurance, payment and related documents relevant to the consignment.',
    'Resolve valuation questions with URA or an authorised customs agent before finalising the declaration.',
  ], { path: '/customs/valuation', keywords: ['customs valuation', 'customs value', 'transaction value', 'import duty'], sections: ['Importing goods into Uganda', 'Customs agents', 'Customs forms and documents'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Customs audits and refunds', 'CUSTOMS', 'A guide to the records, review routes and official channels relevant to customs audits and refund requests.', [
    'Keep the customs declaration, supporting documents, payment evidence and correspondence associated with the consignment.',
    'Read the audit or refund notice carefully and identify the deadline, responsible office and evidence requested.',
    'Submit documents and follow up only through the official customs procedure. Obtain professional assistance when a dispute arises.',
  ], { path: '/customs/audits-refunds', keywords: ['customs audit', 'customs refund', 'post clearance audit', 'duty refund'], sections: ['Customs valuation', 'Objections and appeals', 'Contact URA'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Customs enforcement', 'CUSTOMS', 'Understand the importance of accurate customs declarations, lawful inspections and the records required to resolve an enforcement query.', [
    'Keep declarations, invoices, transport documents, permits and correspondence complete and accessible.',
    'Read any enforcement communication and verify the issuing office and reference using an official URA contact.',
    'Respond within the stated period and seek qualified legal or customs advice where goods, penalties or appeal rights are affected.',
  ], { path: '/customs/enforcement', keywords: ['customs enforcement', 'customs offences', 'inspection', 'seizure', 'customs penalty'], sections: ['Customs offences and enforcement', 'Customs forms and documents', 'Objections and appeals'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Search or verify a TIN', 'TAXPAYER SERVICES', 'Understand the official routes for checking taxpayer registration details or verifying a submitted TIN reference.', [
    'Confirm whether you need to search your own registration, verify a business record or authenticate a document.',
    'Use only the relevant official URA facility and provide information only where the site is verified and the task requires it.',
    'Do not send another person’s identity or taxpayer information through this demonstration.',
  ], { path: '/services/search-tin', keywords: ['search TIN', 'verify TIN', 'taxpayer identity', 'document authentication'], sections: ['NIN as TIN and ERN transition', 'Get or update a Tax Identification Number', 'Verify the official website'], officialUrl: 'https://ura.go.ug/' }),
  createPage('Group TIN registration', 'TAXPAYER SERVICES', 'Understand when an entity and its directors can apply for TIN registration together through URA’s Group TIN process.', [
    'URA describes Group TIN registration for entities whose directors do not yet have TINs. The application covers the entity and its directors together.',
    'The official route uses an online application and a prescribed Excel template for the entity and director information. URA staff verify and approve the applications.',
    'Check the current required identifiers and supporting records before downloading the template. Do not upload real director or company information to this concept.',
  ], { path: '/services/group-tin', keywords: ['group TIN registration', 'company directors', 'entity registration', 'bulk TIN', 'TIN application'], officialUrl: 'https://ura.go.ug/en/domestic-taxes/tin-application/group-tin-registration/', sourceLabel: 'URA · Group TIN Registration', sourceChecked: '30 December 2026' }),
  createPage('Register as a tax agent', 'TAXPAYER SERVICES', 'Understand the official registration route for a tax agent who files returns or handles tax matters on behalf of clients.', [
    'URA’s tax-agent guidance describes online registration through the e-Registration area of the taxpayer portal.',
    'The applicant selects the tax types they will handle, supplies the activation date and submits the registration request.',
    'Keep the acknowledgement reference and wait for URA’s approval notice. This concept does not authorise agents or grant access to client accounts.',
  ], { path: '/services/tax-agent-registration', keywords: ['tax agent registration', 'tax practitioner', 'agent authorisation', 'client returns'], officialUrl: 'https://ura.go.ug/en/tax-services/', sourceLabel: 'URA · Tax Services / Tax Agent Registration', sourceChecked: '30 December 2026' }),
  createPage('Verify the official website', 'SAFETY', 'A reminder to independently verify the destination before entering personal or taxpayer information.', [
    'Check the domain carefully and use a trusted bookmark or official government directory.',
    'Do not trust links sent unexpectedly by SMS, email or social media.',
    'This concept deliberately does not imitate an official government domain and must never be presented as the real URA portal.',
  ], { path: '/verify-official-site', keywords: ['verify', 'official website', 'fraud', 'security'] }),

  createPage('Legal and policy', 'LEGAL · POLICY · GOVERNANCE', 'Browse the legislation, policy references, legal publications and treaty information linked from the public URA website.', [
    'Select the legal or policy subject that matches the question or document you need.',
    'Open the official URA publication and verify its date, legal status and any later amendments.',
    'For a legal interpretation, enforcement matter or binding decision, obtain qualified advice and refer to the current law.',
  ], { path: '/legal-policy', keywords: ['URA legal policy', 'Uganda tax laws', 'tax regulations', 'double taxation agreements'], sections: ['Laws, Acts and Regulations', 'Case Summary Reports', 'Debt Collections', 'Financial Intelligence Authority', 'Double Taxation Agreements', 'Delegated Competent Authority'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Laws, Acts and Regulations', 'LEGAL · POLICY', 'Find legislation and regulatory instruments relevant to tax and customs administration in Uganda.', [
    'Identify the Act, regulation, statutory instrument or amendment relevant to the subject.',
    'Check the official Gazette and current consolidated legislation for commencement, amendments and transitional provisions.',
    'Do not treat this summary as a substitute for the authoritative legal text or legal advice.',
  ], { path: '/legal-policy/laws-acts-regulations', keywords: ['Uganda tax acts', 'tax regulations', 'customs legislation', 'statutory instruments'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Case Summary Reports', 'LEGAL · POLICY', 'A directory entry for public case summaries and decisions referenced in the URA legal and policy section.', [
    'Search by the case name, subject, court or publication period where the official resource supports it.',
    'Read the full judgment or official record before relying on a summary.',
    'Confirm whether a decision has been appealed, distinguished or affected by later law.',
  ], { path: '/legal-policy/case-summary-reports', keywords: ['URA case summaries', 'tax case reports', 'customs case law'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Debt Collections', 'LEGAL · POLICY', 'Public information about tax debt collection, recovery and the need to follow current statutory procedures.', [
    'Read the notice issued to the taxpayer and verify the issuing office and reference through an official URA channel.',
    'Check the applicable law, due process requirements, response period and available review routes.',
    'Seek qualified legal or tax advice before taking action where a debt, enforcement measure or appeal right is disputed.',
  ], { path: '/legal-policy/debt-collections', keywords: ['URA debt collection', 'tax debt recovery', 'tax arrears'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Financial Intelligence Authority', 'LEGAL · POLICY · PARTNER AGENCIES', 'A reference page for the Financial Intelligence Authority and its relationship to Uganda’s public financial integrity framework.', [
    'Identify whether the enquiry belongs to URA, the Financial Intelligence Authority or another competent authority.',
    'Use the responsible authority’s official publication for current duties, reporting routes and guidance.',
    'Do not submit confidential taxpayer, customer or suspicious-transaction details through this concept.',
  ], { path: '/legal-policy/financial-intelligence-authority', keywords: ['Financial Intelligence Authority Uganda', 'FIA Uganda', 'financial intelligence'], officialUrl: 'https://www.fia.go.ug/' }),
  createPage('Double Taxation Agreements', 'LEGAL · POLICY · INTERNATIONAL TAX', 'Understand where Uganda’s double taxation agreements and related international tax references fit into cross-border tax questions.', [
    'Identify the countries, income category, taxpayer status and tax period involved.',
    'Check the signed agreement, protocol, commencement status and domestic implementing law.',
    'Treat any relief or treaty claim as fact-specific and obtain professional advice before filing or withholding.',
  ], { path: '/legal-policy/double-taxation-agreements', keywords: ['Uganda double taxation agreements', 'tax treaties', 'international tax'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Delegated Competent Authority', 'LEGAL · POLICY · INTERNATIONAL TAX', 'A directory entry for competent-authority material and processes referenced in the URA legal and policy section.', [
    'Read the applicable treaty or international agreement and identify the competent-authority provision.',
    'Verify the current contact, submission requirements, confidentiality rules and time limits through the official authority.',
    'Do not send taxpayer records or a mutual-agreement-procedure request through this demonstration.',
  ], { path: '/legal-policy/delegated-competent-authority', keywords: ['delegated competent authority', 'competent authority Uganda', 'mutual agreement procedure'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Opportunities', 'PUBLIC INFORMATION · OPPORTUNITIES', 'A single directory for career opportunities, learning, procurement notices and public auction information published through official URA channels.', [
    'Choose the opportunity category and open its official notice or portal.',
    'Check the publication date, eligibility rules, deadline, supporting documents and any application fee.',
    'Submit applications or bids only through the verified official channel. This concept does not receive applications or payments.',
  ], { path: '/opportunities', keywords: ['URA careers', 'URA internships', 'URA tenders', 'URA e-learning', 'URA auctions'], sections: ['Careers at URA', 'Tax education and learning', 'Tenders and procurement', 'Public customs auctions'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Research and Publications', 'RESEARCH · PUBLICATIONS', 'Browse public research, corporate plans, revenue performance, statistics, innovation and trade publications referenced by URA.', [
    'Choose the publication family and confirm the period and version you need.',
    'Use the original URA publication for data definitions, methodology, scope and any revisions.',
    'Check publication dates and notes before comparing figures across years or using them in research.',
  ], { path: '/research-publications', keywords: ['URA research publications', 'Uganda revenue statistics', 'URA revenue performance', 'trade reports'], sections: ['Research Lab', 'Corporate Plans', 'Research Bulletins', 'Revenue Performance Reports', 'URA Statistics', 'Strategic Documents', 'Innovations', 'Trade Reports'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Research Lab', 'RESEARCH · PUBLICATIONS', 'A directory entry for research and analytical work published through the URA research function.', [
    'Identify the topic, publication date and research scope.',
    'Review the original paper and its methodology before quoting findings or data.',
    'Attribute the original source and check whether the publication has been updated.',
  ], { path: '/research-publications/research-lab', keywords: ['URA research lab', 'tax research Uganda', 'revenue research'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Corporate Plans', 'RESEARCH · PUBLICATIONS', 'Find corporate planning publications and understand how to interpret their reporting periods and targets.', [
    'Select the plan by its financial or strategic period.',
    'Read the scope, objectives, indicators and any published revisions together.',
    'Distinguish planned targets from achieved performance and independently reported results.',
  ], { path: '/research-publications/corporate-plans', keywords: ['URA corporate plans', 'URA strategic plan', 'public sector corporate planning'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Research Bulletins', 'RESEARCH · PUBLICATIONS', 'A directory entry for research bulletins and shorter analytical publications.', [
    'Check the bulletin title, date, topic and the data period it covers.',
    'Read the full publication and its notes before interpreting a chart or headline.',
    'Use the original source when citing findings in reports or public commentary.',
  ], { path: '/research-publications/research-bulletins', keywords: ['URA research bulletins', 'tax research bulletin'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Revenue Performance Reports', 'RESEARCH · PUBLICATIONS', 'A guide to finding revenue performance reporting and understanding the difference between collections, targets and forecasts.', [
    'Select the report and identify its financial year, reporting frequency and coverage.',
    'Check whether figures are provisional, revised, nominal or adjusted and read the accompanying notes.',
    'Use the published report as the source of record when quoting revenue performance.',
  ], { path: '/research-publications/revenue-performance', keywords: ['URA revenue performance reports', 'Uganda revenue collections', 'tax revenue reports'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('URA Statistics', 'RESEARCH · PUBLICATIONS', 'A directory for official statistics relating to revenue, domestic taxes, customs, motor vehicles and administrative activity.', [
    'Choose the statistical series and identify its definition, unit, population and reference period.',
    'Read the metadata and methodological notes before comparing or reusing figures.',
    'Do not infer causation from descriptive statistics without supporting analysis.',
  ], { path: '/research-publications/statistics', keywords: ['URA statistics', 'Uganda tax statistics', 'customs statistics', 'revenue data'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Strategic Documents', 'RESEARCH · PUBLICATIONS', 'A directory for strategic and institutional planning documents published by URA.', [
    'Check the document title, effective period and version.',
    'Distinguish an active strategy from a superseded plan or archived consultation document.',
    'Refer to the official document for institutional commitments and progress reporting.',
  ], { path: '/research-publications/strategic-documents', keywords: ['URA strategic documents', 'URA strategic plan', 'institutional strategy'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Innovations', 'RESEARCH · PUBLICATIONS', 'A directory for innovation, modernization and service-improvement material published by URA.', [
    'Read the original publication to understand the scope and status of the innovation.',
    'Distinguish a proposal, pilot, proof of concept and production service.',
    'Verify current availability and eligibility from the official URA channel before relying on a described service.',
  ], { path: '/research-publications/innovations', keywords: ['URA innovations', 'tax administration innovation', 'digital revenue services'], officialUrl: 'https://ura.go.ug/en/' }),
  createPage('Trade Reports', 'RESEARCH · PUBLICATIONS', 'A directory for trade and customs reports and associated public statistics.', [
    'Identify the reporting period, goods coverage, geography and trade-flow definitions.',
    'Check data sources, methodology, revisions and any limitations described in the report.',
    'Use the official publication for citations and do not treat a summary as a customs ruling.',
  ], { path: '/research-publications/trade-reports', keywords: ['URA trade reports', 'Uganda trade statistics', 'customs reports'], officialUrl: 'https://ura.go.ug/en/' }),

];

export const pageByPath = Object.fromEntries(contentPages.map((page) => [page.path, page]));
