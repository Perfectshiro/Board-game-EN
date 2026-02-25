import React, { useState, useEffect } from 'react';

// Helper function to get a random integer within a range
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};


// Helper function to calculate asset change based on a given level
const getAssetChangeByLevel = (assetType, level) => {
  // Determine the sign of the change from the level variable
  const sign = level < 0 ? -1 : 1;
  // Use absolute value of level to find the correct range
  const absLevel = Math.abs(level);

  if (absLevel === 1) return 0;
  
  let min, max;
  switch (assetType) {
    case 'ทองคำ':
      if (absLevel === 2) [min, max] = [1, 3];
      else if (absLevel === 3) [min, max] = [4, 5];
      else if (absLevel === 4) [min, max] = [6, 7];
      else if (absLevel === 5) [min, max] = [8, 10];
      break;
    case 'ที่ดิน':
      if (absLevel === 2) [min, max] = [1, 1];
      else if (absLevel === 3) [min, max] = [2, 2];
      else if (absLevel === 4) [min, max] = [3, 3];
      else if (absLevel === 5) [min, max] = [4, 5];
      break;
    case 'คริปโต':
      if (absLevel === 2) [min, max] = [1, 3];
      else if (absLevel === 3) [min, max] = [4, 7];
      else if (absLevel === 4) [min, max] = [8, 11];
      else if (absLevel === 5) [min, max] = [12, 15];
      break;
    default:
      return 0;
  }

  // Calculate a random value within the range and apply the sign
  return sign * getRandomInt(min, max);
};

const labelMap = {
  // Assets
  'ทองคำ': 'Gold',
  'ที่ดิน': 'Land',
  'คริปโต': 'Crypto',
  // Businesses
  'ร้านอาหาร': 'Restaurant',
  'ร้านธัญพืช': 'Grain Store',
  'บริการส่งพัสดุ': 'Delivery Service',
  'คริปโต': 'Crypto',
  // ธุรกิจ (Businesses)
  'ร้านอาหาร': 'Restaurant',
  'ร้านธัญพืช': 'Grain Store',
  'บริการส่งพัสดุ': 'Delivery Service',
  // หุ้น (Stocks - ถ้าต้องการเปลี่ยนชื่อโชว์)
  'stockA': 'Stock A',
  'stockB': 'Stock B',
  'stockC': 'Stock C',
  'stockD': 'Stock D',
  'stockE': 'Stock E',
  'stockF': 'Stock F',
  'stockG': 'Stock G',

};

const App = () => {
  const [year, setYear] = useState(0);
  const [stage, setStage] = useState('initial'); // 'initial', 'scenario', 'result', 'end'
  const [scenario, setScenario] = useState({});
  const [scenarioResult, setScenarioResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastScenarioIndex, setLastScenarioIndex] = useState(null);
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);
  const [welcomePage, setWelcomePage] = useState(1);
  
  // New state variables for scenario logic
  const [negativeScenarioCount, setNegativeScenarioCount] = useState(0);
  const [usedScenarioIndices, setUsedScenarioIndices] = useState([]);

  const [assets, setAssets] = useState({
    'ทองคำ': { value: 15, change: 0, totalValue: 15 },
    'ที่ดิน': { value: 15, change: 0, totalValue: 15 },
    'คริปโต': { value: 5, change: 0, totalValue: 5 },
  });
  const [businesses, setBusinesses] = useState({
    'ร้านอาหาร': { value: 3, change: 0 },
    'ร้านธัญพืช': { value: 3, change: 0 },
    'บริการส่งพัสดุ': { value: 3, change: 0 },
  });
  const [stocks, setStocks] = useState({
    stockA: { value: 0, change: 0 },
    stockB: { value: 0, change: 0 },
    stockC: { value: 0, change: 0 },
    stockD: { value: 0, change: 0 },
    stockE: { value: 0, change: 0 },
    stockF: { value: 0, change: 0 },
    stockG: { value: 0, change: 0 },
  });
  
  // Add useEffect to control body scrolling
  useEffect(() => {
    if (showWelcomePopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Clean up the style on component unmount
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showWelcomePopup]);

  const allScenarios = [
    {
      text: 'The global economy faces a massive crisis. Major banks are collapsing, financial markets are paralyzed, and unemployment is skyrocketing worldwide. Investor confidence has vanished in an instant.',
      results: {
        description: 'Stock and Crypto markets plummet. Land values drop significantly. Restaurants, grain stores, and delivery services are hit hard. Gold prices surge as it becomes the ultimate "Safe Haven".',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 3, description: 'Gold acts as a safe-haven asset that people flock to when markets are high-risk and currencies are unstable.' },
          { assetName: 'ที่ดิน', changeLevel: -5, description: 'Economic stagnation halts real estate transactions, leading to non-performing loans (NPLs) and market crashes.' },
          { assetName: 'คริปโต', changeLevel: -5, description: 'Severe loss of investor confidence; Crypto is viewed as an extremely high-risk asset during a crisis.' },
          { assetName: 'ร้านอาหาร', change: -5, description: 'Consumer purchasing power drops drastically as people cut back on daily spending.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Sales decrease due to shrinking purchasing power, though it remains a daily necessity.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Trade slows down significantly, leading to a sharp decline in delivery volumes.' },
          { assetName: 'stockA', change: -5, description: 'All stock prices collapse due to vanishing confidence and business disruptions.' },
          { assetName: 'stockB', change: -5, description: 'All stock prices collapse due to vanishing confidence and business disruptions.' },
          { assetName: 'stockC', change: -5, description: 'All stock prices collapse due to vanishing confidence and business disruptions.' },
          { assetName: 'stockD', change: -5, description: 'All stock prices collapse due to vanishing confidence and business disruptions.' },
          { assetName: 'stockE', change: -5, description: 'All stock prices collapse due to vanishing confidence and business disruptions.' },
          { assetName: 'stockF', change: -5, description: 'Tech stocks are high-risk; investment and demand for non-essential services drop sharply when economic confidence disappears.' },
          { assetName: 'stockG', change: 4, description: 'Gold is a safe-haven asset. Gold Futures benefit from rapid speculation and increased demand during crisis periods.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/jjfjFx8n/1.png",
      sentiment: -1,
    },
   {
      text: 'Crude oil prices skyrocket, leading to a massive increase in transportation and production costs. This drives up the price of all goods, significantly reducing consumer purchasing power.',
      results: {
        description: 'High inflation occurs as operational costs soar. Restaurants, grain stores, and delivery services are hit hard. Overall stocks decline while Gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Acts as an inflation hedge when the overall cost of goods and services rises.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Investors hesitate due to high interest rates and a poor economic outlook.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'Has not yet established a major role as a safe-haven asset against inflation in this era.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Higher raw material and transport costs combine with reduced consumer purchasing power.' },
          { assetName: 'ร้านธัญพืช', change: -3, description: 'Increased production and shipping costs lead to shrinking profit margins.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Surging fuel costs make delivery expensive, leading to lower profits.' },
          { assetName: 'stockA', change: -4, description: 'Rising production costs and weakening consumer demand hurt profitability.' },
          { assetName: 'stockB', change: -4, description: 'Rising production costs and weakening consumer demand hurt profitability.' },
          { assetName: 'stockC', change: 0, description: 'Oil and energy stocks may slightly benefit from higher crude oil prices.' },
          { assetName: 'stockD', change: -4, description: 'Operational costs increase significantly due to high fuel prices.' },
          { assetName: 'stockE', change: 0, description: 'Utility stocks are less affected due to price controls and stable demand.' },
          { assetName: 'stockF', change: -4, description: 'Higher costs and lower purchasing power impact tech company margins and overall sales.' },
          { assetName: 'stockG', change: 4, description: 'In high inflation, Gold is seen as a sanctuary; Gold Futures reflect this demand and speculation.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/vB8p6X68/2.png",
      sentiment: -1,
    },
    {
      text: 'A massive natural disaster occurs, such as a major earthquake, tsunami, or powerful storm hitting key areas. Infrastructure is heavily damaged, production halts, and people suffer severe hardships.',
      results: {
        description: 'Land and real estate are damaged. Restaurants and grain stores are disrupted. Delivery services are hit. Gold prices rise, while Cryptocurrency becomes highly volatile.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Serves as a safe haven during crises and periods of high uncertainty.' },
          { assetName: 'ที่ดิน', changeLevel: -5, description: 'Severe infrastructure damage causes land values in affected areas to plummet.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'The market suffers from a lack of confidence and low liquidity.' },
          { assetName: 'ร้านอาหาร', change: -5, description: 'Stores are destroyed, logistics are blocked, and people stop spending.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Crop damage, transport blockages, and raw material shortages occur.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Damaged transportation routes and a decrease in shippable goods.' },
          { assetName: 'stockA', change: -1, description: 'Business disruption and infrastructure damage lead to economic instability.' },
          { assetName: 'stockB', change: -1, description: 'Operations halt and supply chain issues arise from the disaster.' },
          { assetName: 'stockC', change: -1, description: 'Business disruption and infrastructure damage lead to economic instability.' },
          { assetName: 'stockD', change: -1, description: 'Insurance businesses are hit hard by massive claim payouts.' },
          { assetName: 'stockE', change: -1, description: 'Most industries suffer from the disaster and declining consumer confidence.' },
          { assetName: 'stockF', change: 0, description: 'Direct impact on tech is usually limited unless digital infrastructure or global supply chains are hit.' },
          { assetName: 'stockG', change: 1, description: 'During crises, people turn to Gold; Gold Futures rise following the increased demand for risk hedging.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/QdJD9Fnb/3.png",
      sentiment: -1,
    },
    {
      text: 'Interest rates continue to climb steadily as central banks worldwide hike rates to curb inflation. Borrowing becomes very expensive, making people hesitant to invest or spend.',
      results: {
        description: 'Investment slows down. Stock and Crypto prices decrease. Real estate trading becomes difficult. Store sales drop, while Gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Functions as a shelter when risky assets are being sold off.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'High borrowing costs discourage home/land purchases and slow down investors.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Investors move capital to assets with higher fixed returns (like bonds).' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Higher debt burdens and reduced purchasing power due to the rate hikes.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Lower consumer power and businesses facing higher financial costs.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'Not directly hit by rates, but the overall economic slowdown is a factor.' },
          { assetName: 'stockA', change: -1, description: 'Higher financial costs for businesses; investors shift to fixed-income assets.' },
          { assetName: 'stockB', change: -1, description: 'Higher financial costs for businesses; investors shift to fixed-income assets.' },
          { assetName: 'stockC', change: -1, description: 'Higher financial costs for businesses; investors shift to fixed-income assets.' },
          { assetName: 'stockD', change: -1, description: 'The financial sector is hit by bad debt risks and economic stagnation.' },
          { assetName: 'stockE', change: -1, description: 'Businesses face higher interest expenses and reduced investor interest.' },
          { assetName: 'stockF', change: -1, description: 'Tech companies (often reliant on R&D loans) face higher costs; investors choose safer fixed-income options.' },
          { assetName: 'stockG', change: 1, description: 'High rates often stem from inflation; Gold is a hedge, and Gold Futures benefit from speculation.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/0N5sp9Tq/4.png",
      sentiment: -1,
    },
    {
      text: 'A massive new clean energy source is discovered. Energy costs drop significantly, reshaping the energy industry and manufacturing worldwide.',
      results: {
        description: 'Production costs decrease. Restaurants, grain stores, and delivery services benefit. Related stocks rise, while Gold prices fall.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: -4, description: 'Economic risk decreases with cheaper energy; people shift back to risky assets.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Operational costs fall and the overall economy improves.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Lower energy and transport costs lead to higher profitability.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Lower energy and transport costs lead to higher profitability.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Lower energy and transport costs lead to higher profitability.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Reduced fuel and energy expenses boost overall profit margins.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks benefit from significantly lower energy and operational costs.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing industries gain immensely from cheaper power.' },
          { assetName: 'stockC', change: 1, description: 'Renewable and clean energy stocks benefit directly from this discovery.' },
          { assetName: 'stockD', change: 1, description: 'The financial sector benefits from a growing and more efficient economy.' },
          { assetName: 'stockE', change: 1, description: 'Energy companies that successfully pivot will see growth.' },
          { assetName: 'stockF', change: 1, description: 'Lower energy costs reduce operational expenses for tech companies.' },
          { assetName: 'stockG', change: -1, description: 'Clean energy reduces Gold demand as a hedge; the economy appears more stable for the future.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/jqPFdG16/5.png",
      sentiment: 1,
    },
    {
      text: 'The world opens its doors to trade. Nations cooperate on a massive trade agreement, lowering tariffs and boosting international commerce.',
      results: {
        description: 'Global trade flourishes. Grain stores and delivery services benefit. Related stocks rise, land value increases, and Gold prices fall.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: -4, description: 'Trade uncertainty decreases, causing investors to shift away from safe-haven assets.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Economic expansion and increased investment boost land values.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'The overall market is buoyant and investment levels rise.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Trading improves and people have more purchasing power.' },
          { assetName: 'ร้านธัญพืช', change: 3, description: 'Trading becomes easier, ingredients are diverse, and costs are lower.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Delivery volumes surge due to active international trade.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks benefit from market expansion and better access to resources.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing benefits from new markets and reduced material costs.' },
          { assetName: 'stockC', change: 1, description: 'Industrial stocks gain from market expansion and free trade.' },
          { assetName: 'stockD', change: 1, description: 'The financial sector grows due to increased transaction volumes.' },
          { assetName: 'stockE', change: 1, description: 'Import/Export companies benefit directly from tariff reductions.' },
          { assetName: 'stockF', change: 1, description: 'Flourishing trade increases market opportunities for tech services.' },
          { assetName: 'stockG', change: -1, description: 'Global stability makes Gold less necessary; investors move to high-growth assets.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/HksZzjk3/6.png",
      sentiment: 1,
    },
    {
      text: 'A new viral outbreak spreads rapidly across the globe. Fear takes hold, travel is restricted, and economic activities come to a standstill.',
      results: {
        description: 'Travel halts. Restaurants collapse. Grain and land are hit. Delivery volumes increase, Gold prices rise, and stock prices fall.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 3, description: 'Uncertainty and fear drive people to seek shelter in safe-haven assets.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Reduced travel and business shutdowns hit commercial and tourism land.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Lack of investor confidence; viewed as too risky during a crisis.' },
          { assetName: 'ร้านอาหาร', change: -5, description: 'Quarantines, lockdowns, and travel restrictions cause sales to collapse.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Supply chain disruptions and shrinking consumer purchasing power.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'People shift to online ordering, making delivery services highly demanded.' },
          { assetName: 'stockA', change: -1, description: 'Tourism and entertainment stocks are directly and severely affected.' },
          { assetName: 'stockB', change: -1, description: 'Retail and manufacturing suffer from lockdowns and lower demand.' },
          { assetName: 'stockC', change: -1, description: 'Hospital and pharma might rise, but the overall economic depression is severe.' },
          { assetName: 'stockD', change: -1, description: 'The financial sector is hit by credit risks and loan defaults.' },
          { assetName: 'stockE', change: -1, description: 'Various industries suffer due to halted economic activities.' },
          { assetName: 'stockF', change: -1, description: 'Despite remote work trends, overall consumer activity and business demand decline.' },
          { assetName: 'stockG', change: 1, description: 'Pandemic-driven recession makes Gold the preferred choice to avoid market risks.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/kg1jp9VC/7.png",
      sentiment: -1,
    },
    {
      text: 'Breakthrough biotechnology innovations emerge, offering cures for deadly diseases and drastically improving agricultural yields. People\'s lives are changed forever.',
      results: {
        description: 'Biotech and pharmaceutical stocks surge. Grain stores benefit from better yields. Research-related land value increases, while other assets remain stable.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for research centers, pharmaceutical plants, or smart agriculture sees increased value.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Overall technological advancement can positively influence market sentiment.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact unless new health-focused food trends emerge.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Improved agricultural yields lower costs and provide higher-quality ingredients.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'No direct impact unless there is an increase in biological product shipments.' },
          { assetName: 'stockA', change: 1, description: 'Biotechnology stocks benefit directly from the major scientific discovery.' },
          { assetName: 'stockB', change: 1, description: 'Pharmaceutical and medical stocks benefit directly from clinical breakthroughs.' },
          { assetName: 'stockC', change: 1, description: 'Agriculture and food stocks benefit from enhanced production efficiency.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in biotech ventures see portfolio growth.' },
          { assetName: 'stockE', change: 1, description: 'Health and medical service stocks expand with new treatment options.' },
          { assetName: 'stockF', change: 1, description: 'BioTech innovation is core to R&D; tech firms in this space benefit directly.' },
          { assetName: 'stockG', change: 0, description: 'No direct impact on gold as this is an industry-specific positive advancement.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/sXp4sR2v/8.png",
      sentiment: 1,
    },
    {
      text: 'Nature\'s wrath strikes as heatwaves, floods, and severe storms become more frequent. Significant damage occurs to cities and farmland, impacting the global economy.',
      results: {
        description: 'Agricultural crops are damaged, and land values drop. Restaurants and grain stores suffer. Stocks decline while gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'High uncertainty drives people to seek shelter in safe-haven assets.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'High-risk areas see plummeting values due to damage and investment stagnation.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Market volatility spikes as investor confidence wavers.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Ingredients become scarce and expensive; stores may be physically impacted.' },
          { assetName: 'ร้านธัญพืช', change: -5, description: 'Severe agricultural damage leads to extreme shortages and surging costs.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Damaged infrastructure halts shipping routes and production.' },
          { assetName: 'stockA', change: -1, description: 'Most stocks are hit by the disaster and resulting economic disruption.' },
          { assetName: 'stockB', change: -1, description: 'Broad market decline due to infrastructure damage and logistics issues.' },
          { assetName: 'stockC', change: -1, description: 'Broad market decline due to infrastructure damage and logistics issues.' },
          { assetName: 'stockD', change: -1, description: 'Insurance companies face heavy losses from massive insurance payouts.' },
          { assetName: 'stockE', change: -1, description: 'Broad market decline due to infrastructure damage and logistics issues.' },
          { assetName: 'stockF', change: -1, description: 'Indirect impact via supply chain disruptions and higher operational costs.' },
          { assetName: 'stockG', change: 1, description: 'Disasters drive demand for Gold; Gold Futures reflect this flight to safety.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/pLpQyjTN/9.png",
      sentiment: -1,
    },
    {
      text: 'The nation undertakes massive investment. The government pours budget into roads, high-speed rail, and new ports, creating jobs and connecting the economy.',
      results: {
        description: 'Land values surge. Delivery services benefit. Restaurants and grain stores see higher sales. Infrastructure-related stocks rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'No direct impact on the global value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 3, description: 'Land near new transport hubs and utility projects sees a massive value increase.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Improved economic confidence can provide a boost to the digital asset market.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Increased employment and easier travel lead to higher foot traffic and sales.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Smoother logistics and a better economy drive raw material demand.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Shipping volumes surge due to construction and overall economic expansion.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks may benefit from digital infrastructure investments.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing gains from increased demand and improved logistics.' },
          { assetName: 'stockC', change: 1, description: 'Construction and material stocks benefit directly from government contracts.' },
          { assetName: 'stockD', change: 1, description: 'Financial stocks benefit from increased lending and economic activity.' },
          { assetName: 'stockE', change: 1, description: 'Logistics and transport stocks benefit directly from better infrastructure.' },
          { assetName: 'stockF', change: 1, description: 'Smart infrastructure projects may utilize tech services, boosting the sector.' },
          { assetName: 'stockG', change: 0, description: 'Domestic infrastructure investment is positive but doesn\'t impact gold as a global safe haven.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/pLpQyjTN/9.png",
      sentiment: 1,
    },
    {
      text: 'A major global power faces a fiscal crisis. Government debt skyrockets, and investors lose confidence in its ability to repay, causing global market turmoil.',
      results: {
        description: 'Market volatility spikes. Stocks, Crypto, and Land prices drop significantly. Store sales plummet while gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 3, description: 'High uncertainty and fear regarding national stability drive demand for gold.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Loss of investor confidence and economic slowdown lead to lower property values.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Severe lack of confidence causes high volatility and sell-offs.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Consumer purchasing power drops amid extreme economic uncertainty.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Consumer purchasing power drops amid extreme economic uncertainty.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Trade slows down and business activities stall.' },
          { assetName: 'stockA', change: -1, description: 'Equity markets crash as systemic economic confidence vanishes.' },
          { assetName: 'stockB', change: -1, description: 'Equity markets crash as systemic economic confidence vanishes.' },
          { assetName: 'stockC', change: -1, description: 'Equity markets crash as systemic economic confidence vanishes.' },
          { assetName: 'stockD', change: -1, description: 'Financial stocks are most severely impacted by the sovereign debt crisis.' },
          { assetName: 'stockE', change: -1, description: 'Equity markets crash as systemic economic confidence vanishes.' },
          { assetName: 'stockF', change: -1, description: 'Market panic causes investors to exit high-risk assets like tech stocks.' },
          { assetName: 'stockG', change: 1, description: 'Sovereign debt crisis in major powers makes gold the premier safe-haven choice.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/ZK1nFvHz/11.png",
      sentiment: -1,
    },
    {
      text: 'Multiple nations form a strategic economic alliance, lowering trade barriers and strengthening the region to attract more investment.',
      results: {
        description: 'Trade flourishes. Grain stores and delivery services benefit. Related stocks rise, and land value increases. Gold remains stable.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'Reduced trade uncertainty lowers the immediate demand for gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Foreign investment and regional growth drive up land values.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Improved regional confidence can support the overall crypto market.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Trade growth and economic expansion boost consumer spending.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Easier raw material trade and lower costs benefit the sector.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Shipping volume increases due to vibrant regional trade.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks benefit from access to a larger regional market.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing gains from new markets and easier resource access.' },
          { assetName: 'stockC', change: 1, description: 'Industrial stocks benefit from regional market expansion.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms benefit from increased trade and investment flows.' },
          { assetName: 'stockE', change: 1, description: 'Export/Import companies with regional presence see growth.' },
          { assetName: 'stockF', change: 1, description: 'Reduced barriers open new markets for tech services expansion.' },
          { assetName: 'stockG', change: 0, description: 'Regional economic stability reduces gold demand; no major impact on Gold Futures.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/ZK1nFvHz/11.png",
      sentiment: 1,
    },
    {
      text: 'Jobs are plenty, but workers are scarce. Industries worldwide face a severe labor shortage, driving up production costs and reducing efficiency.',
      results: {
        description: 'Production costs rise, and output slows. Restaurants and grain stores are heavily impacted. Labor-intensive stocks fall; gold rises slightly.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Rises slightly due to economic concerns over high labor-driven inflation.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Not directly affected, though investment activity may slow.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'No direct impact, though the broader market might feel sluggish.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Difficult hiring and high wage costs squeeze profit margins.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Labor shortages in production lead to higher costs and lower output.' },
          { assetName: 'บริการส่งพัสดุ', change: -3, description: 'Driver and staff shortages disrupt service and increase operational costs.' },
          { assetName: 'stockA', change: -1, description: 'Tech sector may face higher R&D labor costs.' },
          { assetName: 'stockB', change: -1, description: 'Labor-intensive manufacturing is hit hard by rising wage expenses.' },
          { assetName: 'stockC', change: -1, description: 'Industries reliant on manual labor face significant cost pressures.' },
          { assetName: 'stockD', change: -1, description: 'Service sectors with high headcount see profitability drop.' },
          { assetName: 'stockE', change: -1, description: 'Retail stocks suffer from the need for high staffing levels.' },
          { assetName: 'stockF', change: -1, description: 'High labor costs hurt R&D budgets, though automation-focused firms might eventually gain.' },
          { assetName: 'stockG', change: 1, description: 'Rising costs and production slowdowns trigger inflation fears, boosting Gold Futures.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/W4V4xRx9/13.png",
      sentiment: -1,
    },
    {
      text: 'The era of Smart Factories begins. Robots and automation replace human labor, making production faster, cheaper, and highly efficient.',
      results: {
        description: 'Production costs drop. Tech and AI-integrated stocks surge. Land for smart factories increases in value, while other assets stay stable.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Land for smart factories may see a slight value increase.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Technological leaps generally support a positive market sentiment.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact, but overall operational costs may eventually drop.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'No direct impact, though ingredient production efficiency may rise.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Logistics become more efficient through automated systems.' },
          { assetName: 'stockA', change: 1, description: 'AI and Robotics stocks benefit directly from this industrial revolution.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing firms adopting this tech see higher efficiency and profit.' },
          { assetName: 'stockC', change: 1, description: 'Industrial stocks that successfully pivot to automation see growth.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in automation technology benefit.' },
          { assetName: 'stockE', change: 1, description: 'Automation and tech systems stocks benefit from Industry 4.0 trends.' },
          { assetName: 'stockF', change: 1, description: 'This is the core of tech! AI, IoT, and Automation firms gain from massive demand.' },
          { assetName: 'stockG', change: 0, description: 'Industrial structural changes are positive and don\'t trigger gold-relevant inflation.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/Tw7YyK1S/14.png",
      sentiment: 1,
    },
    {
      text: 'The government increases taxes. Business profits and certain assets are taxed higher to raise state revenue, leading to stagnant investment.',
      results: {
        description: 'Business profits drop. Stocks, Land, and Crypto prices fall. Retail and delivery services are hit. Gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Economic uncertainty and lower yields from other assets drive gold demand.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Higher property taxes increase holding costs and reduce investment returns.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'High taxes on capital gains make the market less attractive.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Increased business costs and potentially lower consumer spending.' },
          { assetName: 'ร้านธัญพืช', change: -4, description: 'Increased business costs and potentially lower consumer spending.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Higher costs and reduced consumer purchasing power hit logistics.' },
          { assetName: 'stockA', change: -1, description: 'Company profits drop due to higher taxes, making stocks less attractive.' },
          { assetName: 'stockB', change: -1, description: 'Company profits drop due to higher taxes, making stocks less attractive.' },
          { assetName: 'stockC', change: -1, description: 'Company profits drop due to higher taxes, making stocks less attractive.' },
          { assetName: 'stockD', change: -1, description: 'Financial sector is hit by higher taxes and slower economic activity.' },
          { assetName: 'stockE', change: -1, description: 'Company profits drop due to higher taxes, making stocks less attractive.' },
          { assetName: 'stockF', change: -1, description: 'Taxation directly reduces net profits, lowering the appeal of tech investments.' },
          { assetName: 'stockG', change: 1, description: 'Increased taxes can slow the economy; Gold becomes an attractive safety play.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/ZKyKRKS7/15.png",
      sentiment: -1,
    },
    {
      text: 'Vast deposits of rare minerals essential for modern technology are discovered, causing price fluctuations and birthing new industries.',
      results: {
        description: 'Mining and tech-related stocks surge. Grain stores benefit. Gold stays stable, while land near mines increases in value.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'Gold is not among these minerals and is not directly affected.' },
          { assetName: 'ที่ดิน', changeLevel: 3, description: 'Land near discovery sites and transport routes sees a huge value spike.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Growth in mineral-reliant technologies supports the broader market.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact unless localized business booms near mines.' },
          { assetName: 'ร้านธัญพืช', change: 3, description: 'New industries provide cheaper raw materials for production.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Shipping volumes increase for minerals and derived products.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks using these minerals benefit from lower component costs.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing firms benefit from more affordable essential materials.' },
          { assetName: 'stockC', change: 1, description: 'Mining stocks involved in processing or discovery see massive gains.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in the new mineral boom see growth.' },
          { assetName: 'stockE', change: 1, description: 'High-tech firms reliant on rare minerals see expanded production capability.' },
          { assetName: 'stockF', change: 1, description: 'Rare minerals are vital for tech hardware; this helps reduce long-term costs.' },
          { assetName: 'stockG', change: 0, description: 'Mineral discovery has no direct impact on gold, which is a different asset class.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/XYfjfHX9/16.png",
      sentiment: 1,
    },
    {
      text: 'Major trade routes are disrupted and large factories shut down, causing global product shortages and skyrocketing prices.',
      results: {
        description: 'Goods are scarce. Grain stores and restaurants struggle with supply. Delivery services stall. Export/Import stocks fall; Gold rises.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'High uncertainty and inflation from shortages drive gold demand.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'No direct impact, but new investments may slow down.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'Low investor confidence and high overall market volatility.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Ingredient shortages and high prices squeeze profit margins.' },
          { assetName: 'ร้านธัญพืช', change: -3, description: 'Inability to source raw materials leads to higher operational costs.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Logistics disruptions and reduced shippable goods hit the sector.' },
          { assetName: 'stockA', change: -1, description: 'Tech stocks suffer from critical component and hardware shortages.' },
          { assetName: 'stockB', change: -1, description: 'Manufacturing is hit directly by raw material scarcity and halted lines.' },
          { assetName: 'stockC', change: -1, description: 'Industrial stocks suffer from severe supply chain breaks.' },
          { assetName: 'stockD', change: -1, description: 'Financial stocks feel the impact of credit risks and an economic slowdown.' },
          { assetName: 'stockE', change: -1, description: 'Export/Import companies are severely damaged by supply chain halts.' },
          {Assetname: 'stockF', change: -1, description: 'Disruption in manufacturing and logistics hits tech firms reliant on global parts.' },
          { assetName: 'stockG', change: 1, description: 'Shortages and surging prices signal inflation; Gold is viewed as the safe bet.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/0jKxbZLM/17.png",
      sentiment: -1,
    },
    {
      text: 'Governments and private sectors invest heavily in space technology, leading to new innovations and job creation.',
      results: {
        description: 'New technology emerges and employment rises. Related stocks surge. Crypto gains from tech-driven sentiment.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Land for launch sites or research centers may see localized gains.' },
          { assetName: 'คริปโต', changeLevel: 3, description: 'Space tech may integrate blockchain or drive "space economy" digital assets.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact unless niche "space-themed" food trends arise.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'No direct impact unless specialized nutrient needs arise.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'No direct impact unless shipping for space projects increases.' },
          { assetName: 'stockA', change: 1, description: 'Space tech and satellite stocks benefit directly from massive investment.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturers of specialized space hardware see increased orders.' },
          { assetName: 'stockC', change: 1, description: 'Advanced technology and engineering stocks see growth.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in space ventures benefit from long-term growth.' },
          { assetName: 'stockE', change: 1, description: 'Innovation-driven tech stocks gain from space development R&D.' },
          { assetName: 'stockF', change: 1, description: 'Investment in high-end engineering, materials, and AI is a win for tech giants.' },
          { assetName: 'stockG', change: 0, description: 'Industry-specific investment doesn\'t trigger the instability that boosts gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/wxnRFrxr/18.png",
      sentiment: 1,
    },
    {
      text: 'Global awareness for health and the environment peaks. Consumers shift toward eco-friendly and healthy products, forcing a massive business pivot.',
      results: {
        description: 'Businesses face a major shift. Firms that adapt well see stock growth. Gold and Land remain stable.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'No direct impact, though organic farmland might see higher demand.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'No direct impact, though eco-friendly blockchains might gain traction.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Restaurants focusing on health and sustainability see higher popularity.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Demand for organic raw materials and health products rises.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Shipping volumes for health and eco-friendly goods increase.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks focused on health or environmental solutions benefit.' },
          { assetName: 'stockB', change: 1, description: 'Consumer good manufacturers that pivot to sustainable products see growth.' },
          { assetName: 'stockC', change: 0, description: 'Traditional industrial stocks may struggle and need to pivot.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in ESG-compliant businesses benefit.' },
          { assetName: 'stockE', change: 0, description: 'Retailers must adapt quickly to changing consumer tastes.' },
          { assetName: 'stockF', change: 1, description: 'Tech firms creating innovations for health and sustainability gain an edge.' },
          { assetName: 'stockG', change: 0, description: 'A social shift doesn\'t directly impact economic stability or gold prices.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/BvhXFYwM/19.png",
      sentiment: 1,
    },
    {
      text: 'A major global bank faces bankruptcy, sparking panic throughout international financial markets.',
      results: {
        description: 'Financial confidence vanishes instantly. Stocks, Crypto, and Land prices crash. Store sales plummet; Gold prices surge.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 3, description: 'The ultimate safe haven during a systemic collapse of financial confidence.' },
          { assetName: 'ที่ดิน', changeLevel: -5, description: 'Lending freezes and confidence in real estate disappears.' },
          { assetName: 'คริปโต', changeLevel: -5, description: 'A severe loss of trust in the entire financial system leads to massive sell-offs.' },
          { assetName: 'ร้านอาหาร', change: -5, description: 'Liquidity dries up and consumer confidence in spending vanishes.' },
          { assetName: 'ร้านธัญพืช', change: -5, description: 'Businesses lose access to credit and working capital.' },
          { assetName: 'บริการส่งพัสดุ', change: -5, description: 'Trade halts and the banking system failure disrupts logistics.' },
          { assetName: 'stockA', change: -1, description: 'Equity prices crash due to systemic financial failure and lack of liquidity.' },
          { assetName: 'stockB', change: -1, description: 'Equity prices crash due to systemic financial failure and lack of liquidity.' },
          { assetName: 'stockC', change: -1, description: 'Equity prices crash due to systemic financial failure and lack of liquidity.' },
          { assetName: 'stockD', change: -1, description: 'Financial stocks are most heavily devastated by a bank bankruptcy.' },
          { assetName: 'stockE', change: -1, description: 'Equity prices crash due to systemic financial failure and lack of liquidity.' },
          { assetName: 'stockF', change: -1, description: 'The rapid loss of confidence causes a market freefall, hitting high-risk tech stocks hard.' },
          { assetName: 'stockG', change: 1, description: 'A massive crisis of confidence makes Gold Futures skyrocket as the ultimate safety play.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/KvX4tgJS/20.png",
      sentiment: -1,
    },
    {
      text: 'Nations worldwide collaborate to establish a new organization aimed at solving global issues like poverty and pandemics.',
      results: {
        description: 'Increased cooperation leads to global stability. Stocks and Crypto see slight gains, while Gold prices drop as uncertainty fades.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'Reduced global uncertainty lowers the attractiveness of gold as a hedge.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Better economic stability positively impacts the real estate market.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Improved global confidence supports overall market sentiment.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Economic stability encourages consumer spending.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Economic stability encourages consumer spending.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Stabilized economy leads to smoother trade and logistics.' },
          { assetName: 'stockA', change: 1, description: 'Broad market gains as international cooperation fosters a stable investment climate.' },
          { assetName: 'stockB', change: 1, description: 'Broad market gains as international cooperation fosters a stable investment climate.' },
          { assetName: 'stockC', change: 1, description: 'Broad market gains as international cooperation fosters a stable investment climate.' },
          { assetName: 'stockD', change: 1, description: 'Broad market gains as international cooperation fosters a stable investment climate.' },
          { assetName: 'stockE', change: 1, description: 'Broad market gains as international cooperation fosters a stable investment climate.' },
          { assetName: 'stockF', change: 1, description: 'Increased stability is a positive driver for global trade and tech investments.' },
          { assetName: 'stockG', change: -1, description: 'Significant sell-off in Gold Futures as the need for safe-haven assets diminishes.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/Dw6ZVpFn/21.png",
      sentiment: 1,
    },
    {
      text: 'Global expansion of 5G/6G and high-speed networks accelerates digital business growth, making borderless communication a reality.',
      results: {
        description: 'Digital businesses thrive. Tech stocks and Crypto surge. Delivery efficiency improves, and online sales channels expand.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for data centers and e-commerce distribution hubs increases in value.' },
          { assetName: 'คริปโต', changeLevel: 3, description: 'Faster internet supports the growth and adoption of blockchain technology.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Expansion of online delivery channels and improved ordering systems.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Enhanced online sales opportunities and better supply chain logistics.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Improved communication leads to highly efficient logistics and higher volumes.' },
          { assetName: 'stockA', change: 1, description: 'Telecommunications and internet tech stocks benefit directly.' },
          { assetName: 'stockB', change: 1, description: 'E-commerce and online platforms grow with faster connectivity.' },
          { assetName: 'stockC', change: 1, description: 'Network hardware providers benefit from infrastructure investment.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms integrated with digital platforms see growth.' },
          { assetName: 'stockE', change: 1, description: 'Software and tech services benefit from seamless global connectivity.' },
          { assetName: 'stockF', change: 1, description: 'Digital infrastructure is the backbone of tech growth; this boosts the entire sector.' },
          { assetName: 'stockG', change: 0, description: 'Economic growth driver that doesn\'t trigger the instability required to move gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/d0SV37Lf/22.png",
      sentiment: 1,
    },
    {
      text: 'Severe freshwater shortages strike multiple regions, heavily impacting global agriculture and industry.',
      results: {
        description: 'Crops are damaged, causing grain shortages. Land values drop and restaurants suffer. Water-intensive stocks fall while gold rises.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Gold serves as a safe haven during natural resource crises.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Land without water access loses its agricultural and investment value.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Market volatility increases as resource scarcity worries investors.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Ingredients become scarce and expensive; water costs impact operations.' },
          { assetName: 'ร้านธัญพืช', change: -5, description: 'Massive agricultural damage leads to severe shortages and price spikes.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Reduced production leads to lower shippable goods volume.' },
          { assetName: 'stockA', change: -1, description: 'Broad market decline due to rising costs and production halts.' },
          { assetName: 'stockB', change: -1, description: 'Agriculture and food stocks are directly hit by water scarcity.' },
          { assetName: 'stockC', change: -1, description: 'Water-intensive manufacturing sectors face operational disruptions.' },
          { assetName: 'stockD', change: -1, description: 'Utilities may face restrictions and increased costs.' },
          { assetName: 'stockE', change: -1, description: 'Broad market decline due to rising costs and production halts.' },
          { assetName: 'stockF', change: -1, description: 'Indirect supply chain impacts for tech, though less severe than agriculture.' },
          { assetName: 'stockG', change: 1, description: 'Concerns over resource-driven inflation drive investors toward gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/gJCcyfyq/23.png",
      sentiment: -1,
    },
    {
      text: 'Global education undergoes a major overhaul, focusing on future-ready skills, empowering a highly skilled new generation.',
      results: {
        description: 'Human capital potential surges. Innovation increases. EdTech stocks rise, and education-related land value grows.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for new educational institutions or skill centers increases in value.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'A more tech-savvy workforce generally supports digital asset markets.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Higher-skilled workforce leads to increased purchasing power.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Higher-skilled workforce leads to increased purchasing power.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Economic expansion and vibrant trade boost delivery demand.' },
          { assetName: 'stockA', change: 1, description: 'Education technology (EdTech) stocks benefit directly from reform.' },
          { assetName: 'stockB', change: 1, description: 'Corporate training and development software firms see growth.' },
          { assetName: 'stockC', change: 1, description: 'Human resource development and related business sectors flourish.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in education ventures see long-term gains.' },
          { assetName: 'stockE', change: 1, description: 'Online learning platforms play a key role in global skill building.' },
          { assetName: 'stockF', change: 1, description: 'Focus on future skills and innovation directly benefits the tech sector.' },
          { assetName: 'stockG', change: 0, description: 'Social structural change that doesn\'t create the instability affecting gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/xTSTXV19/24.png",
      sentiment: 1,
    },
    {
      text: 'The carbon credit market grows rapidly. Businesses must trade emission rights, incentivizing them to reduce their carbon footprint.',
      results: {
        description: 'Businesses invest in sustainability. Clean energy stocks surge. Traditional industrial stocks decline. Eco-project land value rises.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for renewable energy or carbon-offset forests gains value.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Green crypto initiatives may gain favor as environmental awareness grows.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'Minor cost increases as businesses adapt to green regulations.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'Minor cost increases as businesses adapt to green regulations.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'Minor cost increases as businesses adapt to green regulations.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks providing clean energy or carbon-reduction solutions benefit.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing firms that successfully lower emissions reduce their costs.' },
          { assetName: 'stockC', change: 1, description: 'Clean energy stocks benefit directly from carbon credit demand.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms managing carbon credit trading see new revenue.' },
          { assetName: 'stockE', change: 1, description: 'Environmental consulting and carbon management firms flourish.' },
          { assetName: 'stockF', change: 1, description: 'Tech companies developing green solutions gain significant market share.' },
          { assetName: 'stockG', change: 0, description: 'Environmental policy shift doesn\'t impact gold as a safe-haven asset.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/W1NN7mZK/25.png",
      sentiment: 1,
    },
    {
      text: 'Cures for previously terminal diseases are discovered, significantly improving global health and reducing medical costs.',
      results: {
        description: 'Quality of life improves. Pharmaceutical and medical tech stocks surge. Consumer spending increases as health burdens ease.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for medical centers or pharmaceutical research hubs gains value.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Scientific breakthroughs generally bolster overall market optimism.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Healthier population with more disposable income from medical savings.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Healthier population with more disposable income from medical savings.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Increased demand for medical supplies and general consumer goods.' },
          { assetName: 'stockA', change: 1, description: 'Biotech stocks benefit directly from medical breakthroughs.' },
          { assetName: 'stockB', change: 1, description: 'Pharmaceutical companies producing the cures see massive gains.' },
          { assetName: 'stockC', change: 1, description: 'Hospitals and healthcare services benefit from improved population health.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms with health-focused portfolios see strong returns.' },
          { assetName: 'stockE', change: 1, description: 'Medical equipment and health services see a positive ripple effect.' },
          { assetName: 'stockF', change: 1, description: 'Major innovation in MedTech and BioTech drives the broader tech sector.' },
          { assetName: 'stockG', change: 0, description: 'Social and health-positive factor; does not trigger economic instability.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/rFcM8Gfm/26.png",
      sentiment: 1,
    },
    {
      text: 'The global shift to renewable energy accelerates, leading to a sharp decline in fossil fuel demand.',
      results: {
        description: 'Clean energy flourishes while the oil industry stagnates. Gold rises due to industrial transition uncertainty.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 4, description: 'Energy industry upheaval drives investors toward safe-haven gold.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Solar/wind farm land value rises; oil-related land value drops.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Increased focus on sustainability favors eco-friendly digital assets.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact unless energy costs shift significantly.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'No direct impact unless energy costs shift significantly.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'No direct impact unless energy costs shift significantly.' },
          { assetName: 'stockA', change: -1, description: 'Oil and gas stocks suffer from declining global reliance.' },
          { assetName: 'stockB', change: -1, description: 'Fossil fuel giants face a shrinking market and asset devaluation.' },
          { assetName: 'stockC', change: 1, description: 'Renewable energy stocks benefit directly from the transition.' },
          { assetName: 'stockD', change: -1, description: 'Financial firms with heavy oil and gas exposure may see losses.' },
          { assetName: 'stockE', change: -1, description: 'Oil and gas stocks suffer from declining global reliance.' },
          { assetName: 'stockF', change: 1, description: 'Tech firms developing green energy or efficiency solutions gain advantage.' },
          { assetName: 'stockG', change: 1, description: 'Major energy transition creates short-term uncertainty, boosting gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/650wT7Ph/27.png",
      sentiment: 1,
    },
    {
      text: 'The global population lives longer as birth rates decline, leading to an aging society that impacts labor and consumption.',
      results: {
        description: 'Labor force shrinks. Elderly care and health stocks rise. Land for senior living increases in value.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Land for nursing homes or senior communities increases in value.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'No direct impact, though broad market growth might slow.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'Slowing growth in younger demographics may dampen sales.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'Slowing growth in younger demographics may dampen sales.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'No direct impact, though overall spending patterns may shift.' },
          { assetName: 'stockA', change: 1, description: 'Health tech and medical devices for the elderly see high demand.' },
          { assetName: 'stockB', change: 1, description: 'Senior care services benefit directly from the demographic shift.' },
          { assetName: 'stockC', change: 1, description: 'Hospitals and medical centers gain from increased elderly support.' },
          { assetName: 'stockD', change: 1, description: 'Health insurance and pension management firms see portfolio growth.' },
          { assetName: 'stockE', change: 1, description: 'Retailers adapting to senior needs and services flourish.' },
          { assetName: 'stockF', change: 1, description: 'Tech firms focused on healthcare monitoring and senior assistance gain.' },
          { assetName: 'stockG', change: 0, description: 'Demographic shift that doesn\'t directly impact economic stability.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/VkZ8Bxmr/28.png",
      sentiment: -1,
    },
    {
      text: 'Fast and energy-efficient blockchain technology is adopted across multiple industries beyond just cryptocurrency.',
      results: {
        description: 'Transaction security improves and costs drop. Crypto and related tech stocks surge. Logistics efficiency rises.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for data centers or blockchain hubs increases in value.' },
          { assetName: 'คริปโต', changeLevel: 3, description: 'Blockchain breakthroughs make crypto more efficient and credible.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Improved supply chain management and efficient payment systems.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Transparent and efficient supply chain logistics.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Blockchain-based tracking and logistics management improve efficiency.' },
          { assetName: 'stockA', change: 1, description: 'Blockchain technology developers and service providers benefit.' },
          { assetName: 'stockB', change: 1, description: 'Financial institutions integrating blockchain for efficiency see gains.' },
          { assetName: 'stockC', change: 1, description: 'Industrial firms using blockchain for production transparency grow.' },
          { assetName: 'stockD', change: 1, description: 'Financial institutions integrating blockchain for efficiency see gains.' },
          { assetName: 'stockE', change: 1, description: 'Software firms providing enterprise blockchain solutions flourish.' },
          { assetName: 'stockF', change: 1, description: 'Efficient blockchain adoption across industries drives tech stocks higher.' },
          { assetName: 'stockG', change: 0, description: 'Technological advancement that doesn\'t trigger the instability affecting gold.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/5tZWD8Hf/29.png",
      sentiment: 1,
    },
    {
      text: 'New technologies such as Hyperloop and delivery drones are developed and widely deployed.',
      results: {
        description: 'Delivery volumes surge. Restaurants and grain shops benefit from lower costs. Tech and logistics stocks rise, while land near transport hubs gains value.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct impact on the value of gold.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land near Hyperloop stations or drone distribution centers increases in value.' },
          { assetName: 'คริปโต', changeLevel: 1, description: 'No direct impact, though tech market sentiment remains positive.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Food delivery becomes faster and covers a wider area.' },
          { assetName: 'ร้านธัญพืช', change: 3, description: 'Raw material transport becomes more efficient with reduced logistics costs.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Direct beneficiaries of faster, lower-cost transportation revolutions.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks related to drone or Hyperloop development see gains.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturing stocks providing hardware for new transport systems rise.' },
          { assetName: 'stockC', change: 1, description: 'Industrial sectors benefit from significantly improved supply chain speed.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in next-gen logistics companies see growth.' },
          { assetName: 'stockE', change: 1, description: 'Logistics and transport stocks benefit directly from the revolution.' },
          { assetName: 'stockF', change: 1, description: 'Investment in autonomous logistics is a core driver for the tech sector.' },
          { assetName: 'stockG', change: 0, description: 'Infrastructure development that doesn\'t trigger gold-moving economic instability.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/brPcw8HM/30.png",
      sentiment: 1,
    },
    {
      text: 'The middle class in emerging Asian economies grows rapidly, significantly boosting regional purchasing power.',
      results: {
        description: 'Massive increase in consumer spending. Restaurants, grain shops, and delivery services thrive. Asia-focused stocks and urban land values surge.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: -4, description: 'Strong global economic confidence reduces the demand for safe-haven assets.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Real estate demand in major Asian cities increases significantly.' },
          { assetName: 'คริปโต', changeLevel: 2, description: 'Economic vibrancy and increased investment in Asia support the crypto market.' },
          { assetName: 'ร้านอาหาร', change: 3, description: 'Rising purchasing power leads to a surge in food and beverage sales.' },
          { assetName: 'ร้านธัญพืช', change: 3, description: 'Increased consumer demand drives higher sales of raw ingredients.' },
          { assetName: 'บริการส่งพัสดุ', change: 3, description: 'Increased trade volumes lead to higher delivery service demand.' },
          { assetName: 'stockA', change: 1, description: 'Tech firms with a large or expanding Asian customer base benefit.' },
          { assetName: 'stockB', change: 1, description: 'Consumer goods companies see record sales in Asian markets.' },
          { assetName: 'stockC', change: 1, description: 'Industrial sectors expanding into Asia see increased production demand.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms operating in or holding assets in Asia see growth.' },
          { assetName: 'stockE', change: 1, description: 'Retail and service sectors targeting Asian markets see strong gains.' },
          { assetName: 'stockF', change: 1, description: 'The expanding Asian market provides massive growth opportunities for tech companies.' },
          { assetName: 'stockG', change: -1, description: 'Regional economic stability and growth slightly reduce the need for gold hedging.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/cLbp8fBf/31.png",
      sentiment: 1,
    },
    {
      text: 'The discovery of extraterrestrial life is confirmed, sparking global excitement and impacting research and technology.',
      results: {
        description: 'Scientific and tech breakthroughs accelerate. Crypto benefits from tech hype. Space and biotech stocks surge.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 1, description: 'No direct economic impact on gold value.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land for space research centers or specialized facilities increases in value.' },
          { assetName: 'คริปโต', changeLevel: 3, description: 'Surge in tech interest and speculative innovation supports crypto markets.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'No direct impact on the food and beverage industry.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'No direct impact on the raw materials business.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'No direct physical impact, though data transmission volumes spike.' },
          { assetName: 'stockA', change: 1, description: 'Space tech and satellite stocks receive massive research funding.' },
          { assetName: 'stockB', change: 1, description: 'Manufacturers of space exploration equipment see significant gains.' },
          { assetName: 'stockC', change: 1, description: 'Industrial sectors are inspired by rapid scientific advancements.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in space ventures and research see growth.' },
          { assetName: 'stockE', change: 1, description: 'Innovation-driven tech stocks benefit from discovery-related development.' },
          { assetName: 'stockF', change: 1, description: 'Leap in science and tech stimulates R&D across all tech-related fields.' },
          { assetName: 'stockG', change: 0, description: 'A scientific event that doesn\'t directly impact global economic stability.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/cLbp8fBf/31.png",
      sentiment: 1,
    },
    {
      text: 'Major elections or leadership changes in key nations cause short-term political and economic uncertainty.',
      results: {
        description: 'Market uncertainty rises. Stocks, Crypto, and land values dip. Consumer spending slows while gold prices rise.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'Political uncertainty drives investors toward safe-haven assets.' },
          { assetName: 'ที่ดิน', changeLevel: 1, description: 'Policy shifts create a "wait-and-see" environment for real estate.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Investor confidence drops as crypto is viewed as high-risk during volatility.' },
          { assetName: 'ร้านอาหาร', change: 1, description: 'Consumer purchasing power may temporarily slow down due to caution.' },
          { assetName: 'ร้านธัญพืช', change: 1, description: 'Consumer purchasing power may temporarily slow down due to caution.' },
          { assetName: 'บริการส่งพัสดุ', change: 1, description: 'Delivery volumes may slightly dip due to economic uncertainty.' },
          { assetName: 'stockA', change: -1, description: 'Broad market decline as policy uncertainty causes investment to stall.' },
          { assetName: 'stockB', change: -1, description: 'Broad market decline as policy uncertainty causes investment to stall.' },
          { assetName: 'stockC', change: -1, description: 'Broad market decline as policy uncertainty causes investment to stall.' },
          { assetName: 'stockD', change: -1, description: 'Broad market decline as policy uncertainty causes investment to stall.' },
          { assetName: 'stockE', change: -1, description: 'Broad market decline as policy uncertainty causes investment to stall.' },
          { assetName: 'stockF', change: -1, description: 'High volatility leads investors to pull funds from risky assets like tech stocks.' },
          { assetName: 'stockG', change: 1, description: 'Gold is sought after as a hedge against market and political fluctuations.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/c4JkMrHh/33.png",
      sentiment: -1,
    },
    {
      text: 'A major volcanic eruption impacts global climate, air travel, and agriculture, temporarily darkening parts of the world.',
      results: {
        description: 'Crops are damaged, causing grain shortages. Delivery is disrupted. Markets fall, while gold prices surge as a safe haven.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: 2, description: 'High uncertainty and global economic impact drive gold demand.' },
          { assetName: 'ที่ดิน', changeLevel: -4, description: 'Agricultural land damage and ash-affected areas see a sharp drop in value.' },
          { assetName: 'คริปโต', changeLevel: -4, description: 'Market fear leads to high volatility and a sell-off in risk assets.' },
          { assetName: 'ร้านอาหาร', change: -4, description: 'Ingredients become rare and expensive; transport disruptions hurt sales.' },
          { assetName: 'ร้านธัญพืช', change: -5, description: 'Severe crop damage leads to massive raw material shortages and price spikes.' },
          { assetName: 'บริการส่งพัสดุ', change: -4, description: 'Air travel and logistics are severely hindered by volcanic ash.' },
          { assetName: 'stockA', change: -1, description: 'Agriculture and food stocks are heavily impacted by production loss.' },
          { assetName: 'stockB', change: -1, description: 'Aviation and tourism sectors suffer from prolonged disruptions.' },
          { assetName: 'stockC', change: -1, description: 'Industrial sectors face major supply chain breakdowns.' },
          { assetName: 'stockD', change: -1, description: 'Financial firms face credit risks and an economic slowdown.' },
          { assetName: 'stockE', change: -1, description: 'Transport and logistics stocks are directly hit by travel halts.' },
          { assetName: 'stockF', change: -1, description: 'Indirect supply chain hits and reduced purchasing power in affected zones.' },
          { assetName: 'stockG', change: 1, description: 'Large-scale disasters lead to safe-haven buying, boosting gold prices.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/dVbWY69N/34.png",
      sentiment: -1,
    },
    {
      text: 'A major breakthrough in fusion energy development offers hope for unlimited, clean power.',
      results: {
        description: 'Clean energy costs plummet. Business operational costs drop. Tech stocks surge, while gold prices fall due to increased stability.',
        effects: [
          { assetName: 'ทองคำ', changeLevel: -4, description: 'Economic risk drops significantly with the prospect of cheap, abundant energy.' },
          { assetName: 'ที่ดิน', changeLevel: 2, description: 'Land near fusion plants or areas benefiting from cheap power gains value.' },
          { assetName: 'คริปโต', changeLevel: 3, description: 'Energy breakthroughs support the entire high-tech and crypto mining ecosystem.' },
          { assetName: 'ร้านอาหาร', change: 2, description: 'Massively reduced energy costs lead to higher profit margins.' },
          { assetName: 'ร้านธัญพืช', change: 2, description: 'Massively reduced energy costs lead to higher profit margins.' },
          { assetName: 'บริการส่งพัสดุ', change: 2, description: 'Reduced energy and fuel costs boost profitability across logistics.' },
          { assetName: 'stockA', change: 1, description: 'Tech stocks involved in fusion energy development see massive gains.' },
          { assetName: 'stockB', change: 1, description: 'Energy-intensive industrial stocks benefit from lowered overhead.' },
          { assetName: 'stockC', change: 1, description: 'Clean energy sectors benefit directly from fusion breakthroughs.' },
          { assetName: 'stockD', change: 1, description: 'Financial firms investing in future energy technologies see high returns.' },
          { assetName: 'stockE', change: 1, description: 'Innovation-focused tech stocks benefit from the energy transition.' },
          { assetName: 'stockF', change: 1, description: 'Ultimate clean energy tech will transform the world and create huge tech opportunities.' },
          { assetName: 'stockG', change: -1, description: 'Unlimited energy means massive stability; the need for gold as a hedge crashes.' },
        ]
      },
      qrCodeLink: "https://i.postimg.cc/bJ83GvWQ/35.png",
      sentiment: 1,
    },
  ];
  const handleNextAction = () => {
    if (stage === 'initial' || (stage === 'result' && year < 15)) {
      setIsLoading(true);
      
      setTimeout(() => {
        // กรองเหตุการณ์ที่ยังไม่เคยใช้
        let availableScenarios = allScenarios.filter((_, index) => !usedScenarioIndices.includes(index));
        
        // กรองเหตุการณ์ที่เป็นบวกและลบ
        const positiveScenarios = availableScenarios.filter(s => s.sentiment === 1);
        const negativeScenarios = availableScenarios.filter(s => s.sentiment === -1);
        
        let newScenario;
        let newScenarioIndex;

        // ถ้าจำนวนเหตุการณ์ลบถึง 6 แล้ว ให้สุ่มได้เฉพาะเหตุการณ์บวกเท่านั้น
        if (negativeScenarioCount >= 6) {
          const randomIndex = getRandomInt(0, positiveScenarios.length - 1);
          newScenario = positiveScenarios[randomIndex];
        } else {
          // ถ้ายังไม่ถึง 6 สามารถสุ่มได้ทั้งบวกและลบ
          const randomIndex = getRandomInt(0, availableScenarios.length - 1);
          newScenario = availableScenarios[randomIndex];
        }

        // ค้นหา index เดิมของ scenario ที่ถูกเลือก
        newScenarioIndex = allScenarios.indexOf(newScenario);

        // อัปเดต state
        setScenario(newScenario);
        setScenarioResult('');
        setStage('scenario');
        setYear(prevYear => prevYear + 1);
        
        // ถ้าเป็นเหตุการณ์ลบ ให้อัปเดตจำนวนเหตุการณ์ลบที่เกิดขึ้นแล้ว
        if (newScenario.sentiment === -1) {
            setNegativeScenarioCount(prevCount => prevCount + 1);
        }
        
        // เพิ่ม index ของเหตุการณ์ที่ใช้แล้วลงใน array
        setUsedScenarioIndices(prevIndices => [...prevIndices, newScenarioIndex]);

        setIsLoading(false);
      }, 1000);
    } else if (stage === 'scenario') {
      setScenarioResult(scenario.results.description);

      const newAssets = { ...assets };
      const newBusinesses = { ...businesses };
      const newStocks = { ...stocks };

      // Loop through all effects in the selected scenario
      scenario.results.effects.forEach(effect => {
        const { assetName, changeLevel, change, description } = effect;
        
        if (assetName === 'ทองคำ' || assetName === 'ที่ดิน' || assetName === 'คริปโต') {
          const calculatedChange = getAssetChangeByLevel(assetName, changeLevel);
          const potentialNewValue = newAssets[assetName].totalValue + calculatedChange;
          
          // **************************************************************
          // ** การตรวจสอบเพื่อให้มูลค่าสินทรัพย์ไม่ต่ำกว่า 1 **
          // **************************************************************
          if (potentialNewValue < 1) {
              // ถ้าค่าใหม่น้อยกว่า 1 ให้ตั้งค่าไว้ที่ 1 และคำนวณ change ใหม่
              const actualChange = 1 - newAssets[assetName].totalValue;
              newAssets[assetName].change = actualChange;
              newAssets[assetName].totalValue = 1;
          } else {
              // ถ้าค่าใหม่มากกว่าหรือเท่ากับ 1 ให้ใช้ค่าที่คำนวณได้ตามปกติ
              newAssets[assetName].change = calculatedChange;
              newAssets[assetName].totalValue = potentialNewValue;
          }
        } else if (assetName === 'ร้านอาหาร' || assetName === 'ร้านธัญพืช' || assetName === 'บริการส่งพัสดุ') {
          newBusinesses[assetName].change = change;
          newBusinesses[assetName].value += change;
        } else { // Handle stocks
          newStocks[assetName].change = change;
          newStocks[assetName].value += change;
        }
      });

      setAssets(newAssets);
      setBusinesses(newBusinesses);
      setStocks(newStocks);
      setStage('result');
    } else if (stage === 'result' && year === 15) {
      setStage('end');
    }
  };

  const handleRestart = () => {
    setYear(0);
    setStage('initial');
    setLastScenarioIndex(null);
    setNegativeScenarioCount(0); // Reset negative scenario count
    setUsedScenarioIndices([]); // Reset used scenario indices
    setAssets({
      'ทองคำ': { value: 3, change: 0, totalValue: 3 },
      'ที่ดิน': { value: 3, change: 0, totalValue: 3 },
      'คริปโต': { value: 3, change: 0, totalValue: 3 },
    });
    setBusinesses({
      'ร้านอาหาร': { value: 3, change: 0 },
      'ร้านธัญพืช': { value: 3, change: 0 },
      'บริการส่งพัสดุ': { value: 3, change: 0 },
    });
    setStocks({
      stockA: { value: 0, change: 0 },
      stockB: { value: 0, change: 0 },
      stockC: { value: 0, change: 0 },
      stockD: { value: 0, change: 0 },
      stockE: { value: 0, change: 0 },
      stockF: { value: 0, change: 0 },
      stockG: { value: 0, change: 0 },
    });
  };
  
  const handleGoHome = () => {
    handleRestart(); // รีเซ็ตค่าเกม
    setShowWelcomePopup(true); // แสดงหน้าต้อนรับใหม่
    setWelcomePage(1); // เริ่มหน้าต้อนรับที่หน้าแรก
  };

  
  const getButtonText = () => {
    if (stage === 'initial') {
        return 'Start Game';
    } else if (isLoading) {
        return 'Randomizing...';
    } else if (year === 15 && stage === 'result') {
        return 'Finish Game';
    } else if (stage === 'scenario') {
        return 'Show Results';
    } else if (stage === 'result') {
        return 'Next Scenario';
    } else if (stage === 'end') {
        return 'Restart';
    }
  };
  
  const getButtonColorClass = () => {
    if (year === 15 && stage === 'result') {
        return 'red-gradient';
    }
    if (stage === 'initial' || stage === 'result' || stage === 'end' || isLoading) {
        return 'yellow-gradient';
    }
    return 'orange-gradient';
  };

  const getChangeColorClass = (change) => {
    if (change > 0) return 'text-green';
    if (change < 0) return 'text-red';
    return 'text-yellow';
  };
  
  const getStockIcon = (value) => {
    if (value > 0) return '▲';
    if (value < 0) return '▼';
    return '-';
  };

  const renderFinalResult = () => {
    return (
      <div className="final-result-box full-width-panel">
        <h2 className="scenario-title">Game Summary</h2>
        <p className="final-summary-text bold-text">Final Asset Value:</p>
        <ul className="final-result-list">
          {Object.entries(assets).map(([key, item]) => {
            const assetChange = item.totalValue - 3;
            return (
              <li key={key}>
                <span className="capitalize">{labelMap[key] || key}:</span> {item.totalValue}(
                <span className={getChangeColorClass(assetChange)}>
                  {assetChange > 0 ? '+' : ''}{assetChange}
                </span>
                )
              </li>
            );
          })}
        </ul>
        <p className="final-summary-text bold-text">Total Business Change:</p>
        <ul className="final-result-list">
          {Object.entries(businesses).map(([key, business]) => {
            const businessChange = business.value - 3;
            return (
              <li key={key}>
                <span className="capitalize">{labelMap[key] || key}:</span> (
                <span className={getChangeColorClass(businessChange)}>
                  {businessChange > 0 ? '+' : ''}{businessChange}
                </span>
                )
              </li>
            );
          })}
        </ul>
      </div>
    );
  };
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  useEffect(() => {
    document.body.style.overflow = (showWelcomePopup || showHowToPlay) ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [showWelcomePopup, showHowToPlay]);


  // Function to get description for a specific asset/business/stock
  const getEffectDescription = (assetName) => {
      const effect = scenario?.results?.effects.find(e => e.assetName === assetName);
      return effect ? effect.description : '';
  };
  
  const WelcomePopup = ({ onClose }) => {
    const popupContent = [
      {
        title: 'Welcome to the Game!',
        text: 'This game simulates investment in the world of business and finance. You will face various scenarios each year and see how your investments grow over time.',
      },
      {
        title: 'Pre-game Insight: Sustainable Investment through Sufficiency Economy and Morality',
        text: 'This board game is more than just a race for maximum profit. It is a simulation to practice making smart, rational, and ethical financial decisions. Your choices should be based on the principles of Moderation, Reasonableness, and Self-Immunity, with Knowledge and Morality as the foundation.',
      },
      {
        title: 'Pillar 1: Moderation ⚖️',
        text: 'Moderate investment is not about avoiding investment, but investing appropriately according to your potential and goals. Start by carefully assessing your initial 30 coins. Choose assets that suit your capital to build stability in the early stages.',
      },
      {
        title: 'Pillar 2: Reasonableness 🧠',
        text: 'Before investing in any asset (such as Land, Gold, Crypto, or Stocks), study the asset information in detail from the provided documents. Consider the impacts of random scenario cards. Decisions must be based on data analysis, not just luck.',
      },
      {
        title: 'Pillar 3: Self-Immunity 🛡️',
        text: 'All investments carry risk. Building immunity helps you survive unexpected situations. Diversify: Don’t put all your eggs in one basket. Risk Management: Purchasing insurance or emergency funds in the game prepares you for unforeseen events and effectively reduces financial impact.',
      },
      {
        title: 'Morality: The Key to Sustainable Investment',
        text: 'Morality ensures that your decisions remain sustainable. Integrity: Operating businesses or investments transparently leads to long-term stability. Diligence: Consistently studying data and planning is essential for success. Patience: Investment is not about overnight profit; waiting for assets to grow and enduring market volatility is crucial. Responsibility: Realize the impact of your decisions on yourself and society.',
      },
      {
        title: '1. Understanding "What is Investment?"',
        text: 'Imagine that investment is making your money work for you. Instead of just saving, you buy something expecting it to increase in value or generate income in the future. We invest because of "Inflation"—the phenomenon where goods become more expensive over time, reducing the purchasing power of your money.',
      },
      {
        title: '2. Setting Goals: What do you want from your investment?',
        text: 'Before you start, you must have clear goals. Just like traveling, you need to know your destination to choose the right vehicle. For example, investing for retirement requires long-term growth assets like Land or Gold, which tend to increase in value over many years.',
      },
      {
        title: '3. Knowing the Assets: What can you invest in?',
        text: 'Each asset has its strengths and weaknesses. Savings: High safety but low returns. Gold: A "Safe Haven" asset that usually increases in value during global economic uncertainty. Land: Owning physical space that can be developed or rented out; it usually appreciates in the long run but requires high capital and takes time to sell.',
      },
      {
        title: '4. Investment Planning: How to play this game?',
        text: 'Once you know the assets, strategize well. Do not invest all your money in a single thing. Diversify your funds: keep some in Savings for emergencies, some in Gold for economic downturns, and some in Land for future price appreciation.',
      }
    ];

    const currentPageContent = popupContent[welcomePage - 1];

    return (
        <div className="welcome-popup-overlay">
            <div className="welcome-popup-card">
                <h2 className="popup-title">{currentPageContent.title}</h2>
                <div className="popup-scrollable-content">
                    <p className="popup-text">{currentPageContent.text}</p>
                </div>
                {welcomePage < popupContent.length ? (
                    <button
                        onClick={() => setWelcomePage(prevPage => prevPage + 1)}
                        className="action-button yellow-gradient popup-button"
                    >
                        Next
                    </button>
                ) : (
                    <button
                        onClick={onClose}
                        className="action-button yellow-gradient popup-button"
                    >
                        Start Game
                    </button>
                )}
            </div>
        </div>
    );
  };

  return (
    <div className="board-game-container">
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;600;700&display=swap');

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }

        .blinking {
            animation: blink 1s infinite ease-in-out;
        }
        
        .welcome-popup-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.75);
            backdrop-filter: blur(5px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 100;
        }

        .welcome-popup-card {
            background-color: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
            padding: 2.5rem;
            border-radius: 1.5rem;
            text-align: center;
            color: white;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
            max-width: 56rem;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            
            max-height: 90vh; /* Allow the card to be a maximum height */
            overflow: hidden; /* Hide the overflow on the card itself */
        }
        
        .popup-scrollable-content {
            flex-grow: 1; /* Allow content to fill available space */
            overflow-y: auto; /* Enable vertical scrolling for the content */
            padding-right: 1rem; /* Add some padding to prevent text from touching the scrollbar */
        }

        .popup-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #fde047;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }

        .popup-text {
            font-size: 1.5rem;
            line-height: 1.6;
            margin-bottom: 2rem;
            max-width: 800px;
        }

        .popup-button {
            width: auto;
            min-width: 200px;
            padding: 0.75rem 2rem;
        }

        .board-game-container {
          min-height: 100vh;
          padding: 1rem;
          font-family: 'Prompt', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;

          background-image: url('https://img5.pic.in.th/file/secure-sv1/Middle-Eng288x.png'), url('https://img2.pic.in.th/BG-Eng_1288x.png');
          background-position: left bottom, center center;
          background-size: 100% auto, cover;
          background-repeat: no-repeat;
        }

        .foreground-layer {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: auto;
          z-index: 10;
        }

        .main-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 56rem;
          width: 100%;
          background-color: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(2px);
          padding: 2rem;
          border-radius: 1.5rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          z-index: 20;
          box-sizing: border-box;
        }

        .main-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: #fde047;
          margin-bottom: 1.5rem;
          text-align: center;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
        
        .scenario-box {
          background-color: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(4px);
          color: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1-px rgba(0, 0, 0, 0.06);
          width: 100%;
          box-sizing: border-box;
        }
        
        .final-result-box {
          background-color: rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(4px);
          color: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          width: 100%;
          text-align: center;
          box-sizing: border-box;
        }

        .final-result-list {
            list-style: none;
            padding: 0;
            margin: 1rem 0;
            text-align: left;
            display: inline-block;
        }

        .final-summary-text {
            font-size: 1.125rem;
            margin-bottom: 0.5rem;
        }

        .scenario-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: #fde047;
          margin-bottom: 1rem;
          text-align: center;
        }

        .scenario-text {
          font-size: 1.5rem;
          line-height: 1.625;
          text-align: center;
          min-height: 2.5rem;
        }
        
        .asset-description {
            font-size: 0.875rem;
            color: #d1d5db;
            margin-top: 0.5rem;
            border-left: 2px solid #fde047;
            padding-left: 0.5rem;
            line-height: 1.5;
        }

        .bold-text {
          font-weight: 700;
        }

        .panels-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          width: 100%;
          margin-bottom: 2rem;
        }
        
        .full-width-panel {
            grid-column: 1 / -1;
        }

        @media (min-width: 768px) {
          .panels-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .panel {
          background-color: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(4px);
          color: white;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          box-sizing: border-box;
        }

        .panel-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fde047;
          margin-bottom: 1rem;
          text-align: center;
        }

        .panel-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .panel-list-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.125rem;
        }

        .asset-item-container {
            display: flex;
            flex-direction: column;
            width: 100%;
        }

        .asset-main-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
        }

        .qr-code-container {
            display: flex;
            justify-content: center;
            margin-top: 1rem;
        }

        .qr-code {
            width: 100%;
            height: auto;
            border-radius: 0.5rem;
        }

        .panel-item-change {
          margin-left: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
        }
        
        .text-green {
          color: #57ff8a;
        }

        .text-red {
          color: #ff4b4b;
        }

        .text-yellow {
            color: #fde047;
        }

        .text-gray {
          color: #9ca3af;
        }
        
        .action-button {
          padding: 1rem;
          width: 100%;
          margin-top: 2rem;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          border-radius: 9999px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .action-button.yellow-gradient {
            background: linear-gradient(to right, #fde047, #facc15);
            color: black;
        }
        
        .action-button.yellow-gradient:hover {
            background: linear-gradient(to right, #facc15, #eab308);
            transform: scale(1.02);
        }

        .action-button.orange-gradient {
            background: linear-gradient(to right, #ffa526, #ff7143);
            color: white;
        }
        
        .action-button.orange-gradient:hover {
            background: linear-gradient(to right, #e89522, #e3653d);
            transform: scale(1.02);
        }

        .action-button.red-gradient {
            background: linear-gradient(to right, #ef4444, #b91c1c);
            color: white;
        }

        .action-button.red-gradient:hover {
            background: linear-gradient(to right, #b91c1b, #991b1b);
            transform: scale(1.02);
        }

        .panel.assets-panel {
            min-height: 350px;
        }
            
        .home-button-fixed {position: fixed; 
        bottom: 1.5rem; 
        left: 1.5rem; 
        width: auto; 
        min-width: 140px; 
        background: rgba(0, 0, 0, 0.4); 
        backdrop-filter: blur(8px); 
        color: white; 
        padding: 0.8rem 1.5rem; 
        border-radius: 0.75rem; 
        border: 1px solid rgba(255, 255, 255, 0.2); 
        font-size: 1rem; 
        cursor: pointer; 
        transition: all 0.3s; 
        z-index: 100; }

        .home-button-fixed:hover {
        background: rgba(255, 255, 255, 0.1);
        transform: translateY(-2px);}
        .how-to-button-fixed {
          position: fixed;
          bottom: 5.5rem; /* ขยับขึ้นมาจากปุ่ม Home */
          left: 1.5rem;
          width: auto;
          min-width: 140px;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          color: #fde047; /* สีเหลืองให้เด่น */
          padding: 0.8rem 1.5rem;
          border-radius: 0.75rem;
          border: 1px solid rgba(252, 224, 71, 0.3);
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
          z-index: 50;
        }
        .how-to-button-fixed:hover, .home-button-fixed:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }
          /* เลเยอร์พื้นหลังสีดำโปร่งแสง */
        .image-modal-overlay {
        position: fixed;     /* ให้อยู่กับที่ ไม่เลื่อนตามการ scroll */
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background-color: rgba(0, 0, 0, 0.7); /* สีดำจางๆ */
        display: flex;
        justify-content: center; /* จัดกลางแนวนอน */
        align-items: center;     /* จัดกลางแนวตั้ง */
        z-index: 9999;          /* ตัวเลขสูงๆ เพื่อให้ทับทุกอย่าง (Foreground/Buttons) */
        }

        /* กล่องเนื้อหาข้างใน */
        .image-modal-content {
        position: relative;
        width: calc(100vw - 40px);
        height: auto;
        max-height: calc(100vh - 40px);
        display: flex;
        justify-content: center;
        align-items: center;
        }

        /* รูปภาพวิธีการเล่น */
        .how-to-image {
        width: 100%;
        height: auto;
        
        max-height: calc(100vh - 40px);       /* จำกัดความสูงไม่ให้เลยหน้าจอ */
        object-fit: contain;
        border-radius: 15px;    /* เพิ่มความสวยงาม */
        box-shadow: 0 5px 15px rgba(0,0,0,0.5); /* เพิ่มมิติให้เด้งออกมา */
        }

        .link-button-fixed {
        position: fixed;
        bottom: 1.5rem; /* ระดับเดียวกับปุ่ม Home */
        right: 1.5rem;  /* อยู่ฝั่งขวา */
        width: auto;
        min-width: 140px;
        background: rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(8px);
        color: #ffffff; /* เปลี่ยนเป็นสีเขียวให้ดูต่างจากปุ่มอื่น หรือใช้สีตามใจชอบครับ */
        padding: 0.8rem 1.5rem;
        border-radius: 0.75rem;
        border: 1px solid rgba(87, 255, 138, 0.3);
        font-size: 1rem;
        text-align: center;
        text-decoration: none; /* ลบเส้นใต้ลิงก์ */
        cursor: pointer;
        transition: all 0.3s;
        z-index: 100;
        display: flex;
        align-items: center;
        justify-content: center;
        }

        .link-button-fixed:hover {
        background: rgba(255, 255, 255, 0.1);
        transform: translateY(-2px);
        color: #ffffff;
        }

        .home-button-fixed, 
        .how-to-button-fixed, 
        .link-button-fixed,
        .action-button,
        .popup-button {
            font-family: 'Prompt', sans-serif !important;
            font-weight: 400; /* หรือ 600 ถ้าต้องการให้ตัวหนาขึ้น */
          }
  
        `}

      </style>
      {showWelcomePopup && <WelcomePopup onClose={() => setShowWelcomePopup(false)} />}
        <button onClick={handleGoHome} className="home-button-fixed">
      🏠 Home
      </button>
      
      
      <img src="https://img2.pic.in.th/Artboard-28d183c9af891618f.png" alt="Foreground" className="foreground-layer" />
      
      
      {showWelcomePopup && <WelcomePopup onClose={() => setShowWelcomePopup(false)} />}
        
      

      <div className="main-card">
        <h1 className="main-title">Investment Year: {year}</h1>
        <div className="panels-grid">
            {stage !== 'end' ? (
                <>
                
                <div className="scenario-box full-width-panel">
                    <h2 className="scenario-title">Scenario:</h2>
                    <div className={`scenario-text ${isLoading ? 'blinking' : ''}`}>
                        {isLoading
                            ? 'Randomizing Scenario...'
                            : (stage === 'initial' ? 'Press button to start game' : (
                                  <>
                                  <span>{scenario.text}</span>
                                  {stage === 'result' && (
                                      <span className="text-yellow"> {scenario.results.description}</span>
                                  )}
                                  </>
                              )
                            )
                        }
                    </div>
                </div>
                <div className="panel assets-panel">
                    <h3 className="panel-title">Assets</h3>
                    <ul className="panel-list">
                    {Object.entries(assets).map(([key, item]) => (
                        <li key={key} className="panel-list-item">
                        <div className="asset-item-container">
                            <div className="asset-main-info">
                                <span className="capitalize">{labelMap[key] || key}:</span>
                                <div className="flex-items-center">
                                    <span>{item.totalValue}</span>
                                    {stage === 'result' && (
                                    <span className={`panel-item-change ${getChangeColorClass(item.change)}`}>
                                        ({item.change > 0 ? '+' : ''}{item.change})
                                    </span>
                                    )}
                                </div>
                            </div>
                            {stage === 'result' && (
                            <p className="asset-description">{getEffectDescription(key)}</p>
                            )}
                        </div>
                        </li>
                    ))}
                    </ul>
                </div>
                <div className="panel">
                    <h3 className="panel-title">Business</h3>
                    <ul className="panel-list">
                    {Object.entries(businesses).map(([key, item]) => (
                        <li key={key} className="panel-list-item">
                        <div className="asset-item-container">
                            <div className="asset-main-info">
                                <span className="capitalize">{labelMap[key] || key}:</span>
                                <div className="flex-items-center">
                                    {stage === 'result' && (
                                    <span className={`panel-item-change ${getChangeColorClass(item.change)}`}>
                                        ({item.change > 0 ? '+' : ''}{item.change})
                                    </span>
                                    )}
                                </div>
                            </div>
                            {stage === 'result' && (
                            <p className="asset-description">{getEffectDescription(key)}</p>
                            )}
                        </div>
                        </li>
                    ))}
                    </ul>
                    {stage === 'result' && (
                        <div className="qr-code-container">
                            <img src={scenario.qrCodeLink} alt="QR Code" className="qr-code" />
                        </div>
                    )}
                </div>
                <div className="panel">
                    <h3 className="panel-title">Stocks</h3>
                    <ul className="panel-list">
                    {Object.entries(stocks).map(([key, item]) => (
                        <li key={key} className="panel-list-item">
                        <div className="asset-item-container">
                            <div className="asset-main-info">
                                <span className="capitalize">{labelMap[key] || key}:</span>
                                <div className="flex-items-center">
                                    {stage === 'result' && (
                                        <span className={`panel-item-change ${getChangeColorClass(item.change)}`}>
                                            ({getStockIcon(item.change)})
                                        </span>
                                    )}
                                </div>
                            </div>
                            {stage === 'result' && (
                                <p className="asset-description">{getEffectDescription(key)}</p>
                            )}
                        </div>
                        </li>
                    ))}
                    </ul>
                </div>
                </>
            ) : (
                renderFinalResult()
            )}
        </div>
        <button
          onClick={stage === 'end' ? handleRestart : handleNextAction}
          className={`action-button ${getButtonColorClass()} ${isLoading ? 'blinking' : ''}`}
          disabled={isLoading}
        >
          {getButtonText()}
        </button> 
        
       
        
         

      </div>
      {showHowToPlay && (
        <div className="image-modal-overlay" onClick={() => setShowHowToPlay(false)}>
          <div className="image-modal-content" onClick={e => setShowHowToPlay(false)}>
            <img 
              src="https://img2.pic.in.th/7d498bd1855f0119a283ca2ac5b1e72f.png"  
            className="how-to-image"
            />
            </div>
            </div>
          )}

          <button onClick={() => setShowHowToPlay(!showHowToPlay)} className="how-to-button-fixed">
            📖 How to Play?
            </button>

            {/* เพิ่มปุ่มใหม่ (ฝั่งขวา) ตรงนี้ */}
            <a 
              href="https://nextgen-investors.vercel.app/"  /* ใส่ URL ของคุณที่นี่ */
         
              rel="noopener noreferrer"     /* เพื่อความปลอดภัย */
              className="link-button-fixed"
            >
              Go to Landing Page
            </a>
      
    </div>
    
  );
};

export default App;
