// Question bank for the traffic-acquisition theme (multiple choice).
// c = category, q = question, a = the correct answer, w = three wrong answers.
// The four choices are shuffled for each player.
window.QUESTIONS = [
  // ---- Channels ----
  { c: 'Channels', q: 'Which is a primary source of organic website traffic?', a: 'Search engines', w: ['Paid ads', 'Display banners', 'Affiliate links'] },
  { c: 'Channels', q: 'What does the term "direct traffic" mean?', a: 'Visitors typing the URL or using bookmarks', w: ['Visitors clicking links from other sites', 'Visitors arriving via search results', 'Visitors arriving via social media'] },
  { c: 'Channels', q: 'What is referral traffic?', a: 'Visitors arriving through links from other websites', w: ['Visitors arriving from your own domain', 'Visitors who sign up to your newsletter', 'Visitors who watched a video on social media'] },
  { c: 'Channels', q: 'What is social traffic?', a: 'Visitors arriving via social media platforms', w: ['Visitors arriving via email links', 'Visitors who clicked ads on other sites', 'Visitors who came from a conference'] },
  { c: 'Channels', q: 'What is paid traffic?', a: 'Visitors who arrive after you pay for ads', w: ['Visitors who arrive after someone calls you', 'Visitors who arrive via email', 'Visitors who arrive via recommendations'] },
  { c: 'Channels', q: 'Which is an example of organic social traffic?', a: 'A post shared on your Facebook page', w: ['A sponsored post on Facebook', 'An ad on Google', 'An email newsletter'] },

  // ---- SEO ----
  { c: 'SEO', q: 'What does SEO stand for?', a: 'Search Engine Optimization', w: ['Social Engine Optimization', 'Site Engine Optimization', 'Search Engine Ordering'] },
  { c: 'SEO', q: 'What is the main goal of SEO?', a: 'Rank higher in search results', w: ['Increase ad spend', 'Boost social followers', 'Grow the email list'] },
  { c: 'SEO', q: 'Which of these is a form of on-page SEO?', a: 'Optimizing the page title and meta description', w: ['Building backlinks from other sites', 'Posting on social media', 'Writing a blog post'] },
  { c: 'SEO', q: 'Which of these is a form of off-page SEO?', a: 'Building backlinks to your site', w: ['Adding alt text to images', 'Updating your homepage text', 'Improving page speed'] },
  { c: 'SEO', q: 'What does a "backlink" mean?', a: 'A link from another site to yours', w: ['A link you add to your own site', 'A link between two pages of your site', 'A link you share on social media'] },
  { c: 'SEO', q: 'What is keyword research?', a: 'Finding search terms people type, to target with content', w: ['Writing keywords on every page', 'Researching your competitor\'s traffic', 'Counting the keywords in your text'] },
  { c: 'SEO', q: 'What is alt text on an image?', a: 'A text description of the image, for accessibility and SEO', w: ['A caption under the image', 'The file name of the image', 'A list of tags used to boost the image'] },
  { c: 'SEO', q: 'Which of these affects SEO ranking?', a: 'Page speed', w: ['The color of the background', 'The font of the footer text', 'How many videos play automatically'] },
  { c: 'SEO', q: 'What is black hat SEO?', a: 'Tricks that break search rules', w: ['Writing good content', 'Following best practices', 'Adding alt text to images'] },
  { c: 'SEO', q: 'What is a "title tag"?', a: 'The text shown in the browser tab and search results', w: ['The title of your homepage', 'The header of your article', 'The text of the menu bar'] },

  // ---- Paid Ads ----
  { c: 'Paid Ads', q: 'What does "CPC" stand for?', a: 'Cost Per Click', w: ['Cost Per Ratio', 'Cost Per Clicks', 'Cost Per Chance'] },
  { c: 'Paid Ads', q: 'What does "CPM" stand for?', a: 'Cost Per Mille', w: ['Cost Per Minute', 'Cost Per Message', 'Cost Per Mobile'] },
  { c: 'Paid Ads', q: 'What does "CPA" stand for?', a: 'Cost Per Acquisition', w: ['Cost Per App', 'Cost Per Action', 'Cost Per Ad'] },
  { c: 'Paid Ads', q: 'What is conversion rate?', a: 'The percentage of visitors who complete the desired action', w: ['The percentage of visitors who leave immediately', 'The percentage of visitors who open the newsletter', 'The percentage of visitors who click a link'] },
  { c: 'Paid Ads', q: 'What is retargeting?', a: 'Showing ads to people who visited your site but didn\'t convert', w: ['Showing ads to new visitors only', 'Sending emails to past customers', 'Posting retargeted images on social'] },
  { c: 'Paid Ads', q: 'What is a landing page?', a: 'A page visitors land on after clicking an ad or link', w: ['The main homepage of the site', 'A page in your FAQ', 'A page you create for printing'] },
  { c: 'Paid Ads', q: 'What is a search ad?', a: 'An ad that appears in search results when people search keywords', w: ['An ad that appears on social media', 'An ad on a website you control', 'An ad that emails people'] },

  // ---- Social Media ----
  { c: 'Social Media', q: 'What does "organic" mean in social media?', a: 'Unpaid reach, content you post without paying for', w: ['Paid reach only', 'Reach through email', 'Reach through referrals'] },
  { c: 'Social Media', q: 'What is an "impression" in social media?', a: 'Each time the post is shown to someone', w: ['Each time someone clicks the post', 'Each like the post gets', 'Each share of the post'] },
  { c: 'Social Media', q: 'What is "engagement"?', a: 'Likes, comments, shares and saves', w: ['The number of people who unsubscribe', 'The number of ad clicks', 'The number of product returns'] },
  { c: 'Social Media', q: 'What is audience targeting?', a: 'Showing ads to specific audiences you choose', w: ['Showing ads to anyone who visits the site', 'Posting without a target', 'Emailing the whole list'] },
  { c: 'Social Media', q: 'What is "reach"?', a: 'The number of unique people who see your content', w: ['The number of clicks on your content', 'The number of impressions', 'The number of comments'] },

  // ---- Email Marketing ----
  { c: 'Email Marketing', q: 'What is an "open rate"?', a: 'The percentage of recipients who open the email', w: ['The percentage who buy the product', 'The percentage who forward the email', 'The percentage who unsubscribe'] },
  { c: 'Email Marketing', q: 'What is a "click-through rate"?', a: 'The percentage who click a link in the email', w: ['The percentage who reply to the email', 'The percentage who delete it', 'The percentage who mark it as spam'] },
  { c: 'Email Marketing', q: 'What is a "lead magnet"?', a: 'Something free you give in exchange for contact details', w: ['The magnet that pulls visitors to your website', 'A link you place in a footer', 'A magnetic badge for visitors'] },
  { c: 'Email Marketing', q: 'What is the main goal of email marketing for traffic?', a: 'Getting people to click links and visit your site', w: ['Getting people to unsubscribe', 'Deleting the list', 'Sending more emails'] },

  // ---- Content Marketing ----
  { c: 'Content Marketing', q: 'What is content marketing?', a: 'Creating useful content to attract and engage visitors', w: ['Marketing your content on ads', 'Publishing content without a strategy', 'Hiring a content manager for the whole company'] },
  { c: 'Content Marketing', q: 'What role do blog posts have in acquiring traffic?', a: 'They target search terms and build authority', w: ['They sell products directly', 'They send visitors away', 'They need no readers'] },
  { c: 'Content Marketing', q: 'What is a "case study"?', a: 'A story showing a customer\'s results', w: ['A study of your own site speed', 'A list of all your customers', 'A plan for acquiring more customers'] },

  // ---- Metrics & KPIs ----
  { c: 'Metrics & KPIs', q: 'What is "bounce rate"?', a: 'The percentage of visitors who leave after seeing one page', w: ['The percentage of visitors who sign up', 'The percentage of visitors who convert', 'The percentage of visitors who comment'] },
  { c: 'Metrics & KPIs', q: 'What is "dwell time"?', a: 'The time visitors spend reading or interacting with a page', w: ['The time visitors spend on the site name', 'The time until they leave the page permanently', 'The time between two visits of one user'] },
  { c: 'Metrics & KPIs', q: 'What is a "funnel"?', a: 'The path a visitor takes from awareness to conversion', w: ['The path between two pages of your site', 'The list of all your emails', 'The path from your homepage to the blog'] },
  { c: 'Metrics & KPIs', q: 'What is "CAC"?', a: 'Customer Acquisition Cost', w: ['Customer Acquisition Charge', 'Customer Appointment Cost', 'Customer Average Cost'] },
  { c: 'Metrics & KPIs', q: 'What is "LTV"?', a: 'Lifetime Value of a customer', w: ['Last Time Value', 'Lead Time Value', 'Large Time Value'] },
  { c: 'Metrics & KPIs', q: 'What is a "lead"?', a: 'A visitor who shows interest, e.g. by signing up', w: ['A visitor who buys a product', 'A visitor who leaves the site', 'A visitor who scrolls down the page'] },
];
